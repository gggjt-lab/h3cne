#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
H3CNE PDF 题库自动解析器
自动从PDF提取题目、选项、答案、解析，生成JSON数据文件
"""

import re
import json
import sys
from pathlib import Path

try:
    import fitz  # PyMuPDF
except ImportError:
    print("请先安装PyMuPDF: pip install PyMuPDF")
    sys.exit(1)


class H3CNEParser:
    def __init__(self, pdf_path):
        self.pdf_path = pdf_path
        self.questions = []
        self.categories = [
            {"id": "basic", "name": "第1篇 计算机网络基础", "keywords": ["OSI", "TCP", "UDP", "IP", "MAC", "以太网", "CSMA", "光纤", "WLAN", "ping", "ARP", "FTP", "TFTP"]},
            {"id": "device", "name": "第2篇 H3C网络设备操作入门", "keywords": ["MSR", "VTY", "Console", "Telnet", "SSH", "boot-loader", "sysname", "save", "display", "FTP", "TFTP", "Xmodem", "Comware"]},
            {"id": "switch", "name": "第3篇 配置局域网交换", "keywords": ["STP", "VLAN", "Trunk", "access", "hybrid", "MAC地址表", "链路聚合", "bridge-aggregation", "802.1x", "端口隔离"]},
            {"id": "tcpip", "name": "第4篇 高级TCP/IP知识", "keywords": ["子网", "掩码", "广播地址", "网络地址", "DNS", "DHCP", "IPv6", "OSPF", "RIP", "NAT"]},
            {"id": "route", "name": "第5篇 配置IP路由", "keywords": ["静态路由", "ip route-static", "RIP", "OSPF", "DR", "BDR", "LSDB", "LSA", "Cost", "Preference", "Metric"]},
            {"id": "security", "name": "第6篇 配置安全的分支网络", "keywords": ["ACL", "firewall", "NAT", "NAPT", "Easy IP", "nat server", "包过滤"]},
            {"id": "wan", "name": "第7篇 广域网接入和互连", "keywords": ["PPP", "HDLC", "PAP", "CHAP", "LCP", "NCP", "MP", "PPPoE", "帧中继"]}
        ]

    def extract_text(self):
        """从PDF提取文本"""
        doc = fitz.open(self.pdf_path)
        text = ""
        for page in doc:
            text += page.get_text() + "\n"
        doc.close()
        return text

    def detect_category(self, question_text):
        """根据关键词检测题目所属分类"""
        scores = {cat["id"]: 0 for cat in self.categories}
        for cat in self.categories:
            for keyword in cat["keywords"]:
                if keyword in question_text:
                    scores[cat["id"]] += 1

        best_cat = max(scores, key=scores.get)
        return best_cat if scores[best_cat] > 0 else "basic"

    def parse_questions(self, text):
        """解析题目"""
        # 清理文本
        text = re.sub(r'www\.ictsvr\.com|WWW\.1CtSVr\.COm|西安玄甲科技.*', '', text)
        text = re.sub(r'H3C认证考试 群号.*', '', text)

        # 分割题目块 (以数字编号或QUESTION开头)
        patterns = [
            r'(?:^|\n)(?:QUESTION\s+)?(\d+)[、\.\s]+(.+?)(?=^(?:QUESTION\s+)?(?:\d+)[、\.\s]+|\Z)',
            r'(?:^|\n)([\d一二三四五六七八九十]+)[、\.\s]+(.+?)(?=^(?:[\d一二三四五六七八九十]+)[、\.\s]+|\Z)'
        ]

        raw_blocks = []
        for pattern in patterns:
            matches = list(re.finditer(pattern, text, re.DOTALL | re.MULTILINE))
            if len(matches) > 5:
                for m in matches:
                    raw_blocks.append((m.group(1), m.group(2).strip()))
                break

        if not raw_blocks:
            # 备用方案：按行分割，找答案标记
            lines = text.split('\n')
            current_block = []
            for line in lines:
                if re.match(r'^(?:QUESTION\s+)?\d+[、\.\s]', line) and current_block:
                    raw_blocks.append(("", "\n".join(current_block)))
                    current_block = [line]
                else:
                    current_block.append(line)
            if current_block:
                raw_blocks.append(("", "\n".join(current_block)))

        # 解析每个题目块
        for num, block in raw_blocks:
            question = self.parse_single_question(block)
            if question:
                self.questions.append(question)

        return self.questions

    def parse_single_question(self, block):
        """解析单个题目"""
        lines = [l.strip() for l in block.split('\n') if l.strip()]
        if len(lines) < 3:
            return None

        # 提取题目文本 (第一行或包含问号的行)
        question_text = ""
        for line in lines:
            if '?' in line or '______' in line or '（' in line or '以下' in line:
                question_text = line
                break
        if not question_text:
            question_text = lines[0]

        # 清理题目文本
        question_text = re.sub(r'^\d+[、\.\s]*', '', question_text)
        question_text = re.sub(r'^QUESTION\s+\d+\s*', '', question_text)

        # 提取选项 (A/B/C/D/E/F/G开头)
        options = []
        option_pattern = re.compile(r'^([A-G])[、\.\s)]+(.+)$')
        for line in lines:
            match = option_pattern.match(line)
            if match:
                options.append(f"{match.group(1)}. {match.group(2).strip()}")

        # 提取答案
        answer = []
        answer_patterns = [
            r'答案[:：]\s*([A-G,，\s]+)',
            r'答案[:：]\s*([A-G]+)',
            r'#\s*答案[:：]\s*([A-G,，\s]+)',
        ]
        for pattern in answer_patterns:
            match = re.search(pattern, block)
            if match:
                ans_text = match.group(1).upper()
                answer = [a.strip() for a in re.split(r'[,，\s]+', ans_text) if a.strip()]
                break

        # 提取解析
        explanation = ""
        exp_patterns = [
            r'注释[:：]\s*(.+?)(?=\n|$)',
            r'解释[:：]\s*(.+?)(?=\n|$)',
            r'解析[:：]\s*(.+?)(?=\n|$)',
        ]
        for pattern in exp_patterns:
            match = re.search(pattern, block, re.DOTALL)
            if match:
                explanation = match.group(1).strip()
                break

        # 检测题型
        q_type = "single"
        if "多选" in question_text or "（多选）" in block or len(answer) > 1:
            q_type = "multiple"

        # 检测分类
        category = self.detect_category(question_text + " " + " ".join(options))

        if not options or not answer:
            return None

        return {
            "id": len(self.questions) + 1,
            "category": category,
            "question": question_text,
            "options": options,
            "answer": answer,
            "explanation": explanation or "暂无解析",
            "type": q_type
        }

    def save_json(self, output_path="quiz_data.json"):
        """保存为JSON"""
        data = {
            "exam_info": {
                "title": "H3CNE-GB0-191 认证网络工程师",
                "duration": 60,
                "total_questions": len(self.questions),
                "pass_score": 600,
                "full_score": 1000,
                "format": "不定项选择题，错选漏选不得分"
            },
            "categories": self.categories,
            "questions": self.questions
        }

        with open(output_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)

        print(f"✅ 成功提取 {len(self.questions)} 道题目")
        print(f"📁 已保存到: {output_path}")

        # 统计分类
        cat_count = {}
        for q in self.questions:
            cat = q["category"]
            cat_count[cat] = cat_count.get(cat, 0) + 1

        print("\n📊 分类统计:")
        for cat in self.categories:
            count = cat_count.get(cat["id"], 0)
            print(f"   {cat['icon']} {cat['name']}: {count}题")

        return data


def main():
    if len(sys.argv) < 2:
        pdf_file = input("请输入PDF文件路径: ").strip()
    else:
        pdf_file = sys.argv[1]

    if not Path(pdf_file).exists():
        print(f"❌ 文件不存在: {pdf_file}")
        sys.exit(1)

    print(f"🔍 正在解析: {pdf_file}")
    parser = H3CNEParser(pdf_file)
    text = parser.extract_text()
    parser.parse_questions(text)
    parser.save_json("quiz_data.json")

    print("\n💡 提示: 将生成的 quiz_data.json 复制到答题系统目录即可使用")


if __name__ == "__main__":
    main()
