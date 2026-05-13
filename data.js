
        {
            id: 415,
            category: "route",
            question: "两台MSR路由器通过广域网连接并通过RIPv2动态完成了远端路由学习，路由表稳定后，在______秒之内，两台路由器广域网之间一定会有RIP Response message传递。",
            options: [
                "A. 30",
                "B. 60",
                "C. 90",
                "D. 180"
            ],
            answer: ["A"],
            explanation: "RIP更新周期为30秒，稳定后每30秒发送Response报文维护路由表。",
            type: "single"
        },
        {
            id: 416,
            category: "route",
            question: "在MSR路由器上要查看路由表的综合信息，如总路由数量、RIP路由数量、OSPF路由数量、激活路由数量等，可以使用如下哪些命令？",
            options: [
                "A. display ip routing-table statistics",
                "B. display ip routing-table",
                "C. display ip routing-table accounting",
                "D. display route summary"
            ],
            answer: ["A"],
            explanation: "display ip routing-table statistics查看路由表统计信息。",
            type: "single"
        },
        {
            id: 417,
            category: "route",
            question: "在路由器的路由表中有一条目的网段为10.168.100.0/24的路由，其Cost为20，Preference为255，那么关于该路由的说法，如下哪些是正确的？",
            options: [
                "A. 这条路由一定是通过动态路由学习到的",
                "B. 这条路由的优先级是最高值，表示任何来自不可信源端的路由",
                "C. Cost 20表示该路由的跳数是20",
                "D. 这是一条有效的动态路由"
            ],
            answer: ["A", "D"],
            explanation: "静态路由不存在cost；Preference 255是BGP的优先级（最低优先级）；Cost 20在RIP中表示20跳。",
            type: "multiple"
        },
        {
            id: 418,
            category: "route",
            question: "两台空配置的路由器MSR-1、MSR-2通过各自的S1/0接口背靠背直连，互连网段为192.0.0.0/24。配置RIPv1后，如果其中一台路由器的局域网段为10.0.0.0/24，那么在另外一台路由器的路由表将学习到______。",
            options: [
                "A. 10.0.0.0/24",
                "B. 10.0.0.0/8",
                "C. 10.0.0.0/16",
                "D. 无法学习"
            ],
            answer: ["B"],
            explanation: "RIPv1不支持子网掩码，只能学习自然分类网段（A类10.0.0.0/8）。",
            type: "single"
        },
        {
            id: 419,
            category: "route",
            question: "两台MSR路由器通过GE0/0互连，运行RIPv2。在MSR-1上添加配置：firewall enable; acl 3000; rule 0 deny udp destination-port eq 520; rule 5 permit ip。并将ACL应用在GE0/0的inbound方向。那么______。",
            options: [
                "A. MSR-1上仍然拥有到对端的RIP路由",
                "B. MSR-1上不能学习到对端的RIP路由",
                "C. MSR-2上仍然拥有到对端的RIP路由",
                "D. MSR-2上不能学习到对端的RIP路由"
            ],
            answer: ["B", "C"],
            explanation: "MSR-1 inbound方向拒绝UDP 520（RIP端口），无法接收MSR-2的RIP更新；MSR-2仍能发送和接收，所以有路由。",
            type: "multiple"
        },

        // ========== 第6篇 配置安全的分支网络 ==========
        {
            id: 501,
            category: "security",
            question: "客户路由器的GE0/0接口下连接了局域网主机HostA（192.168.0.2/24），Serial6/0连接远端。配置ACL：acl 3003 rule 0 permit tcp; rule 5 permit icmp; acl 2003 rule 0 deny source 192.168.0.0 0.0.0.255。将3003 inbound、2003 outbound应用在GE0/0。那么______。（多选）",
            options: [
                "A. HostA不能ping通该路由器上的两个接口地址",
                "B. HostA不能ping通6.6.6.2，但可以ping通192.168.0.1",
                "C. HostA不能ping通192.168.0.1，但可以ping通6.6.6.2",
                "D. HostA可以Telnet到该路由器上"
            ],
            answer: ["C", "D"],
            explanation: "2003 outbound拒绝源地址192.168.0.0/24的所有报文，所以HostA ping网关时返回的echo reply被拒绝；但ping外网时，外网返回的echo reply不受此ACL限制。3003允许tcp，所以Telnet可以。",
            type: "multiple"
        },
        {
            id: 502,
            category: "security",
            question: "NAPT主要对数据包的______信息进行转换？（多选）",
            options: [
                "A. 数据链路层",
                "B. 网络层",
                "C. 传输层",
                "D. 应用层"
            ],
            answer: ["B", "C"],
            explanation: "NAPT（网络地址端口转换）转换网络层IP地址和传输层端口号。",
            type: "multiple"
        },
        {
            id: 503,
            category: "security",
            question: "下面关于Easy IP的说法中，错误的是______。",
            options: [
                "A. Easy IP是NAPT的一种特例",
                "B. 配置Easy IP时不需要配置ACL来匹配需要被NAT转换的报文",
                "C. 配置Easy IP时不需要配置NAT地址池",
                "D. Easy IP适合用于NAT设备拨号或动态获得公网IP地址的场合"
            ],
            answer: ["B"],
            explanation: "Easy IP需要配置ACL匹配待转换报文，直接使用接口IP作为NAT地址，无需配置地址池。",
            type: "single"
        },
        {
            id: 504,
            category: "security",
            question: "若NAT设备的公网地址是通过ADSL由运营商动态分配的，在这种情况下，可以使用______。",
            options: [
                "A. 静态NAT",
                "B. 使用地址池的NAPT",
                "C. Basic NAT",
                "D. Easy IP"
            ],
            answer: ["D"],
            explanation: "Easy IP直接使用接口获取的动态IP进行NAT，适合拨号/DHCP获取动态IP的场景。",
            type: "single"
        },
        {
            id: 505,
            category: "security",
            question: "在路由器上配置了如下ACL：acl number 3000 match-order auto; rule 0 deny; rule 5 permit source 192.168.9.0 0.0.7.255。假设该ACL应用在正确的接口以及正确的方向上，那么______。（多选）",
            options: [
                "A. 源网段为192.168.15.0/24发出的数据流被允许通过",
                "B. 源网段为192.168.9.0/21发出的数据流被允许通过",
                "C. 源网段为192.168.9.0/21发出的数据流被禁止通过",
                "D. 源网段为192.168.9.0/22发出的数据流被禁止通过"
            ],
            answer: ["A", "B"],
            explanation: "match-order auto深度优先，地址范围小的优先匹配。rule 5掩码21位(0.0.7.255)比rule 0的deny（全匹配）范围小，所以优先匹配rule 5。192.168.15.0/24在192.168.9.0/21范围内（9.0-15.255），被允许。",
            type: "multiple"
        },
        {
            id: 506,
            category: "security",
            question: "某网络连接：HostA----GE0/0--MSR-1--S1/0---------S1/0--MSR-2--GE0/0----HostB。要求仅仅限制HostA与HostB之间的ICMP报文，如下哪些做法是可行的？（多选）",
            options: [
                "A. 在MSR-1上配置ACL禁止HostA到HostB的ICMP报文，应用在GE0/0的outbound方向",
                "B. 在MSR-1上配置ACL禁止HostA到HostB的ICMP报文，应用在S1/0的outbound方向",
                "C. 在MSR-1上配置ACL禁止HostB到HostA的ICMP报文，应用在S1/0的outbound方向",
                "D. 在MSR-1上配置ACL禁止HostB到HostA的ICMP报文，应用在GE0/0的outbound方向"
            ],
            answer: ["B", "D"],
            explanation: "限制HostA→HostB的ICMP：在MSR-1 S1/0 outbound拒绝A→B；或限制HostB→HostA：在MSR-1 GE0/0 outbound拒绝B→A。注意方向与接口的对应关系。",
            type: "multiple"
        },
        {
            id: 507,
            category: "security",
            question: "在MSR路由器上，可以使用______命令清除NAT会话表项。",
            options: [
                "A. clear nat",
                "B. clear nat session",
                "C. reset nat session",
                "D. reset nat table"
            ],
            answer: ["C"],
            explanation: "H3C设备使用reset nat session清除NAT会话表项。",
            type: "single"
        },
        {
            id: 508,
            category: "security",
            question: "私网设备A的IP地址是192.168.1.1/24，其对应的公网IP是2.2.2.1；公网设备B的IP地址是2.2.2.5。现需要设备A对公网提供Telnet服务，可以在NAT设备上使用下列哪项配置？",
            options: [
                "A. nat outbound配置",
                "B. nat server protocol tcp global 2.2.2.1 23 inside 192.168.1.1 23",
                "C. nat server protocol telnet global 2.2.2.1 inside 192.168.1.1",
                "D. nat server protocol icmp global 2.2.2.1 inside 192.168.1.1"
            ],
            answer: ["B"],
            explanation: "nat server用于公网访问私网（反向NAT），需要指定协议、公网地址端口、私网地址端口。",
            type: "single"
        },
        {
            id: 509,
            category: "security",
            question: "使用display nat session命令查看NAT信息，显示如下：Protocol GlobalAddr Port InsideAddr Port DestAddr Port - 198.80.28.11 --- 10.0.0.2 --- VPN:0,status:NOPAT。由此信息可知私网地址是______。（多选）",
            options: [
                "A. 192.80.28.12",
                "B. 10.0.0.1",
                "C. 192.80.29.4",
                "D. 10.0.0.2",
                "E. 192.80.28.11"
            ],
            answer: ["B", "D"],
            explanation: "InsideAddr列显示私网地址：10.0.0.1和10.0.0.2。",
            type: "multiple"
        },

        // ========== 第7篇 广域网接入和互连 ==========
        {
            id: 601,
            category: "wan",
            question: "客户的两台MSR30路由之间通过广域网接口S0/0互连，运行PPP以及RIP协议。要分别配置PPP PAP验证和RIP明文验证。这两种验证方式的相同点是______。",
            options: [
                "A. 都是两次握手验证方式",
                "B. 都是在网络上传递明文关键字",
                "C. 用户名和密码都以明文的形式在网络上传播",
                "D. 都采用128bit密钥长度"
            ],
            answer: ["B"],
            explanation: "PAP和RIP明文验证都在网络上传输明文信息；PAP两次握手但RIP不是；PAP传用户名密码但RIP明文验证只有密钥。",
            type: "single"
        },
        {
            id: 602,
            category: "wan",
            question: "从接口信息Serial0/0 current state:UP, Line protocol current state:UP, Link layer protocol is PPP, LCP opened, IPCP opened可以得知______。（多选）",
            options: [
                "A. 已经和远端设备完成了PPP协商，成功建立了PPP链路",
                "B. 和远端设备之间成功完成了PPP PAP或者CHAP的验证",
                "C. 在这台路由器上已经可以ping通对端的地址了",
                "D. 该接口信息提示，在该接口下还可以配置第二个IP地址"
            ],
            answer: ["A", "D"],
            explanation: "LCP和IPCP opened说明PPP协商成功；无法判断是否配置/通过验证；可以配置从IP地址（subordinate）。",
            type: "multiple"
        },
        {
            id: 603,
            category: "wan",
            question: "两台路由器通过V.35电缆背靠背连接，在V.35接口上运行PPP协议。一台路由器上显示Serial6/0 current state:UP, Line protocol current state:DOWN。可以推测______。（多选）",
            options: [
                "A. 两路由器之间的物理连接正常，但PPP协议协商没有成功",
                "B. PPP的LCP协商有可能未通过",
                "C. PPP验证可能失败了",
                "D. 两路由器V.35接口的IP地址有可能不在同一网段"
            ],
            answer: ["A", "B", "C"],
            explanation: "物理层UP说明物理连接正常，协议层DOWN说明链路层协商失败（LCP失败或验证失败）。IP地址不在同一网段不影响链路层协议状态。",
            type: "multiple"
        },
        {
            id: 604,
            category: "wan",
            question: "在MSR-1上配置了[MSR-1-rip-1]silent-interface all。那么______。（多选）",
            options: [
                "A. 此命令使MSR-1的所有接口只接收路由更新而不发送路由更新",
                "B. 此命令使MSR-1的所有接口只发送路由更新而不接受路由更新",
                "C. 配置此命令10分钟后，MSR-2路由表中的RIP路由消失",
                "D. 配置此命令10分钟后，MSR-1路由表中的RIP路由消失"
            ],
            answer: ["A", "C"],
            explanation: "silent-interface all使所有接口只接收不发送RIP更新；邻居180秒（老化时间）后删除路由，不是10分钟。",
            type: "multiple"
        },
        {
            id: 605,
            category: "wan",
            question: "某大型金融网络中需要使用多种广域网协议和路由协议。为增强网络安全性，希望选择的协议具备验证、加密、接入控制等安全措施。那么在选择广域网协议和路由协议时，下列哪些协议可能满足要求？（多选）",
            options: [
                "A. PPP",
                "B. HDLC",
                "C. RIPv2",
                "D. RIPv1"
            ],
            answer: ["A", "C"],
            explanation: "PPP支持PAP/CHAP验证、地址协商；RIPv2支持明文/MD5验证。HDLC不支持验证，RIPv1不支持验证。",
            type: "multiple"
        },
        {
            id: 606,
            category: "wan",
            question: "XYZ公司的两个分支之间用同步专线互连，使用HDLC作为封装协议。下面关于HDLC安全性的说法正确的是______。",
            options: [
                "A. HDLC的安全性不如PPP那样丰富，HDLC只能使用PAP方式的验证",
                "B. HDLC的安全性不如PPP，它不支持PAP和CHAP验证，而仅能提供明文方式的验证",
                "C. HDLC的安全性不强，提供两种验证方式，但验证中的用户名密码都以明文的方式传送",
                "D. HDLC不支持验证"
            ],
            answer: ["D"],
            explanation: "HDLC协议本身不支持任何形式的验证机制。",
            type: "single"
        },
        {
            id: 607,
            category: "wan",
            question: "下列关于HDLC的说法，正确的是______。（多选）",
            options: [
                "A. HDLC协议是面向比特的数据链路层协议",
                "B. HDLC可以支持IP地址协商",
                "C. HDLC协议采用统一的帧格式",
                "D. HDLC只能运行于异步链路之上"
            ],
            answer: ["A", "C"],
            explanation: "HDLC是面向比特的数据链路层协议，统一帧格式，只支持同步链路，不支持IP地址协商（PPP支持）。",
            type: "multiple"
        },
        {
            id: 608,
            category: "wan",
            question: "下面对PPP PAP验证的描述，正确的是______。（多选）",
            options: [
                "A. PAP验证是一个二次握手协议",
                "B. PAP的用户名是明文的，但是密码是机密的",
                "C. PAP的用户名是密文的，密码是明文的",
                "D. PAP的用户名和密码都是明文的"
            ],
            answer: ["A", "D"],
            explanation: "PAP两次握手，被验证方直接发送明文用户名和密码。",
            type: "multiple"
        },
        {
            id: 609,
            category: "wan",
            question: "在LCP协商阶段，PPP会协商哪些内容？（多选）",
            options: [
                "A. 链路层封装协议类型",
                "B. 验证方式",
                "C. 最大传输单元",
                "D. 网络层协议类型"
            ],
            answer: ["B", "C"],
            explanation: "LCP协商：工作方式（SP/MP）、验证方式、最大传输单元。网络层协议类型在NCP阶段协商。",
            type: "multiple"
        },
        {
            id: 610,
            category: "wan",
            question: "PPP在建立链路之前要经历一系列的协商过程，正确的协商次序是______。",
            options: [
                "A. LCP > PAP/Chap > NCP",
                "B. PAP/CHAP > LCP > NCP",
                "C. LCP > NCP > PAP/CHAP",
                "D. NCP > LCP > PAP/CHAP"
            ],
            answer: ["A"],
            explanation: "PPP协商顺序：LCP（链路建立）→ 验证（PAP/CHAP，可选）→ NCP（网络层配置）。",
            type: "single"
        },
        {
            id: 611,
            category: "wan",
            question: "在PPP会话建立的过程中，当物理层不可用时，PPP链路处于______阶段。",
            options: [
                "A. Establish",
                "B. Network",
                "C. Authentication",
                "D. Dead",
                "E. Terminate"
            ],
            answer: ["D"],
            explanation: "PPP链路阶段：Dead（物理层不可用）→ Establish（LCP协商）→ Authenticate（验证）→ Network（NCP协商）→ Terminate。",
            type: "single"
        },
        {
            id: 612,
            category: "wan",
            question: "在MSR路由器上将链路封装从PPP改为HDLC的命令是______。",
            options: [
                "A. line hdlc",
                "B. link-protocol hdlc",
                "C. encapsulation hdlc",
                "D. line-protocol hdlc"
            ],
            answer: ["B"],
            explanation: "H3C设备使用link-protocol hdlc或link-protocol ppp修改链路层封装协议。",
            type: "single"
        },
        {
            id: 613,
            category: "wan",
            question: "在display interface命令的显示中，下列哪项的LCP和NCP的状态表示PPP链路已经建立完成？",
            options: [
                "A. LCP Closed, IPCP Opened",
                "B. LCP Closed, IPCP Closed",
                "C. LCP Opened, IPCP Opened",
                "D. LCP Initial, IPCP Closed"
            ],
            answer: ["C"],
            explanation: "LCP Opened表示链路控制协议协商成功，IPCP Opened表示IP网络控制协议协商成功，PPP链路可用。",
            type: "single"
        },
        {
            id: 614,
            category: "wan",
            question: "两台空配置的MSR路由器MSR-1和MSR-2通过各自的S1/0接口背靠背互连。在MSR-2的S1/0接口下增加配置：ppp pap local-user 123 password simple 456。那么______。（多选）",
            options: [
                "A. 在MSR-1的S1/0接口上只需配置PPP封装以及IP地址即可互通",
                "B. 在MSR-1的S1/0接口上如果只配置PPP封装以及IP地址则不可互通",
                "C. 在进行PAP验证时，MSR-2会先把用户名123和密码456发给MSR-1",
                "D. 在进行PAP验证时，MSR-2会先把密码456以明文的方式发送给MSR-1"
            ],
            answer: ["A", "C"],
            explanation: "PAP验证可选配置，不配置验证也可互通；PAP被验证方发送用户名和密码（明文）。",
            type: "multiple"
        },
        {
            id: 615,
            category: "wan",
            question: "客户的两台路由器MSR-1、MSR-2的广域网链路采用PPP协议，要求MSR-1作为主验证方通过CHAP方式验证MSR-2。那么MSR-2上需要哪些配置？（多选）",
            options: [
                "A. [MSR-2]ppp chap user user",
                "B. [MSR-2]ppp chap password simple password",
                "C. [MSR-2-Serial1/0]ip address ppp-negotiate",
                "D. [MSR-2-Serial1/0]ppp chap user user"
            ],
            answer: ["C", "D"],
            explanation: "CHAP被验证方需要在接口下配置用户名（ppp chap user）和密码（ppp chap password）；ip address ppp-negotiate用于IP地址协商获取。",
            type: "multiple"
        },
        {
            id: 616,
            category: "wan",
            question: "XYZ公司的两个分公司处于不同地区，其间要搭建广域网连接。广域网采用PPP协议，要求密码类的报文信息不允许在网络上明文传送，那么该采取如下哪种PPP验证协议？",
            options: [
                "A. PAP",
                "B. CHAP",
                "C. MD5",
                "D. 3DES"
            ],
            answer: ["B"],
            explanation: "CHAP三次握手，不在网络上传输密码，使用MD5哈希挑战响应，安全性高于PAP。",
            type: "single"
        },
        {
            id: 617,
            category: "wan",
            question: "在一个PPP连接中，关于NCP的说法错误的是______。",
            options: [
                "A. NCP用于协商验证方式",
                "B. NCP用于协商数据链路上所传输的数据包的格式与类型",
                "C. NCP用来建立、拆除和监控数据链路",
                "D. NCP可以配置不同的网络层协议"
            ],
            answer: ["A", "C"],
            explanation: "LCP用于协商验证方式、建立/拆除/监控链路；NCP用于协商网络层协议和数据包格式（如IPCP协商IP地址）。",
            type: "multiple"
        },
        {
            id: 618,
            category: "wan",
            question: "两台路由器RTA和RTB使用串口背靠背互连，RTA配置HDLC，RTB配置PPP。两台设备上都配置了正确的IP地址，那么会发生的情况是______。",
            options: [
                "A. RTB串口物理层up，协议层down",
                "B. RTB串口物理层down，协议层down",
                "C. RTA串口物理层up，协议层保持up状态",
                "D. RTA和RTB串口的物理层和协议层都为down"
            ],
            answer: ["A"],
            explanation: "物理层V.35连接正常所以物理层UP，但两端链路层协议不一致（HDLC vs PPP），协议层DOWN。",
            type: "single"
        },
        {
            id: 619,
            category: "wan",
            question: "客户的WAN网络只支持同步方式，同时MSR-2的S1/0需要从对端的MSR-1协商获得IP地址。那么在两台路由器的S1/0接口可以运行______。（多选）",
            options: [
                "A. PPP",
                "B. HDLC",
                "C. PPP+RIP",
                "D. HDLC+RIP"
            ],
            answer: ["A", "C"],
            explanation: "PPP支持IP地址协商（IPCP），HDLC不支持地址协商；同步方式支持PPP和HDLC。",
            type: "multiple"
        },
        {
            id: 620,
            category: "wan",
            question: "客户的两台路由器MSR-1、MSR-2的广域网接口S0/0采用PPP协议，通过配置RIP互相学习对端的路由。在MSR-1上有如下配置：rip 1; network 10.0.0.0; import-route static; ip route-static 0.0.0.0 0.0.0.0 Serial0/0。那么关于这个配置的错误解释是______。",
            options: [
                "A. RIP引入静态配置的默认路由并发布给MSR-2",
                "B. 配置中的RIP 1意味着配置的RIP版本是V1版本",
                "C. 通过如上配置MSR-1不会通过RIP动态发布默认路由给对端",
                "D. 通过如上配置MSR-1可以通过RIP动态发布默认路由给对端"
            ],
            answer: ["A", "C"],
            explanation: "RIP 1是进程号不是版本号；import-route static引入静态路由，默认路由会被引入并发布。",
            type: "multiple"
        }
    ]
};

// 导出数据（支持CommonJS和ES Module）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = QUIZ_DATA;
}
