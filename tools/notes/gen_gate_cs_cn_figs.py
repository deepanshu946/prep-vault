#!/opt/anaconda3/bin/python3
"""Generate zoom-proof SVG diagrams for GATE CS: Computer Networks."""
import os
import re
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from flowfig import FlowSpec
from plotfig import PlotCanvas

THEME = 'indigo'
ACC = '#4B47B0'
DARK = '#322F80'
SOFT = '#E8E7F7'
TRAP = '#A4452C'
OK = '#1F7A5A'
SLATE = '#46535F'
AMBER = '#B4570F'


def prefix_svg_ids(svg: str, prefix: str) -> str:
    """Ensure every id/url(#)/href="#..." inside an SVG is unique."""
    ids = set(re.findall(r'\bid="([^"]+)"', svg))
    for old_id in sorted(ids, key=len, reverse=True):
        new_id = f'{prefix}_{old_id}'
        svg = svg.replace(f'id="{old_id}"', f'id="{new_id}"')
        svg = svg.replace(f'url(#{old_id})', f'url(#{new_id})')
        svg = svg.replace(f'xlink:href="#{old_id}"', f'xlink:href="#{new_id}"')
        svg = svg.replace(f'href="#{old_id}"', f'href="#{new_id}"')
    return svg


def make_concept_map() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.g.attr(nodesep='0.26', ranksep='0.40')
    f.node('L', 'Layering & Link\nOSI/TCP-IP, CRC,\nCSMA/CD, ALOHA')
    f.node('A', 'Addressing & Routing\nCIDR, Subnetting,\nNAT, RIP, OSPF, BGP', highlight=True)
    f.node('T', 'Transport Layer\nTCP, UDP, ARQ,\nCongestion (AIMD)', highlight=True)
    f.node('P', 'Application Layer\nHTTP, DNS, SMTP,\nFTP, DHCP')
    f.node('S', 'Network Security\nRSA, DH, Hashing,\nTLS, Firewalls')
    f.edge('L', 'A', 'frames→pkts')
    f.edge('A', 'T', 'end-to-end')
    f.edge('T', 'P', 'ports/sockets')
    f.edge('T', 'S', 'TLS / IPSec')
    f.edge('P', 'S', 'HTTPS')
    return prefix_svg_ids(f.to_svg(aria_label='Computer Networks big-picture concept map'), 'cn_cmap')


def make_osi_stack() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.g.attr(nodesep='0.22', ranksep='0.36')
    f.node('APP', 'Application\n(HTTP, DNS, SMTP)\nPDU: Message', fillcolor=SOFT, color=ACC, fontcolor=DARK)
    f.node('TR', 'Transport\n(TCP, UDP)\nPDU: Segment', highlight=True)
    f.node('NW', 'Network\n(IPv4/IPv6, ICMP)\nPDU: Packet', highlight=True)
    f.node('DL', 'Data Link\n(Ethernet, ARP)\nPDU: Frame', fillcolor='#E2F1EA', color=OK, fontcolor='#14543E')
    f.node('PH', 'Physical\n(Cables, Signals)\nPDU: Bits', fillcolor='#F4F3FA', color=SLATE, fontcolor='#1D1C1A')
    f.edge('APP', 'TR', '+L4 hdr')
    f.edge('TR', 'NW', '+L3 hdr')
    f.edge('NW', 'DL', '+L2 hdr/trl')
    f.edge('DL', 'PH', 'encode')
    return prefix_svg_ids(f.to_svg(aria_label='TCP/IP protocol stack encapsulation and PDU names'), 'cn_osi')


def make_sliding_window_plot() -> str:
    pc = PlotCanvas(theme=THEME, width_in=4.7, height_in=2.3, xlabel='a = Tp / Tt (delay-to-tx ratio)', ylabel='Link Efficiency (η)', zero_axes=False)
    ax = pc.ax
    a = np.linspace(0.05, 10, 300)
    for N, col, lbl in [(1, TRAP, 'Stop-and-Wait (N=1)'), (4, AMBER, 'N = 4'), (8, OK, 'N = 8'), (16, ACC, 'N = 16')]:
        eta = np.minimum(1.0, N / (1.0 + 2.0 * a))
        ax.plot(a, eta, color=col, linewidth=1.8, label=lbl)
    ax.axhline(1.0, color='#888', linestyle=':', linewidth=0.8)
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 1.12)
    ax.set_yticks([0, 0.25, 0.5, 0.75, 1.0])
    ax.legend(fontsize=6.6, frameon=True, facecolor='#FFFFFF', edgecolor='#DDD', loc='upper right')
    ax.set_title('Efficiency η = min(1, N / (1 + 2a))', fontsize=7.6, color=DARK, fontweight='bold', pad=4)
    return prefix_svg_ids(pc.to_svg(aria_label='Sliding window link efficiency versus a = Tp/Tt'), 'cn_sw')


def make_cidr_lpm() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.g.attr(nodesep='0.28', ranksep='0.44')
    f.node('PKT', 'Incoming IP\n145.36.109.70', fillcolor='#FBEBDB', color=AMBER, fontcolor='#7C3A07')
    f.node('RTR', 'Router Lookup\n(Longest Prefix\nMatch)', highlight=True)
    f.node('E1', '145.36.0.0/16\n→ Interface E1\n(16-bit match)', fillcolor='#E2F1EA', color=OK, fontcolor='#14543E')
    f.node('E2', '145.36.128.0/17\n→ No match', fillcolor='#F4F3FA', color=SLATE, fontcolor='#555')
    f.node('E3', '0.0.0.0/0\n→ Default (0 bits)', fillcolor='#F4F3FA', color=SLATE, fontcolor='#555')
    f.edge('PKT', 'RTR', 'dest IP')
    f.edge('RTR', 'E1', 'best match', color=OK, penwidth='1.6')
    f.edge('RTR', 'E2', 'miss', style='dashed', color=SLATE)
    f.edge('RTR', 'E3', 'fallback', style='dashed', color=SLATE)
    return prefix_svg_ids(f.to_svg(aria_label='CIDR longest prefix matching forwarding decision'), 'cn_lpm')


def make_tcp_handshake() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.g.attr(nodesep='0.34', ranksep='0.52')
    f.node('C1', 'Client: CLOSED')
    f.node('S1', 'Server: LISTEN')
    f.node('C2', 'Client: SYN-SENT', fillcolor=SOFT, color=ACC, fontcolor=DARK)
    f.node('S2', 'Server: SYN-RCVD', fillcolor=SOFT, color=ACC, fontcolor=DARK)
    f.node('EST', 'ESTABLISHED', highlight=True)
    f.edge('C1', 'C2', 'active open')
    f.edge('C2', 'S2', 'SYN (x)')
    f.edge('S1', 'S2', 'passive open', style='dashed')
    f.edge('S2', 'EST', 'SYN-ACK (y, x+1)')
    f.edge('C2', 'EST', 'ACK (y+1)', color=OK, penwidth='1.5')
    return prefix_svg_ids(f.to_svg(aria_label='TCP 3-way handshake state transitions'), 'cn_tcp3')


def make_tcp_cwnd_plot() -> str:
    pc = PlotCanvas(theme=THEME, width_in=4.8, height_in=2.35, xlabel='Transmission Round (RTT)', ylabel='cwnd (MSS)', zero_axes=False)
    ax = pc.ax
    # Phase 1: Slow Start 1->2->4->8->16 (rounds 0..4), ssthresh starts at 16
    # Phase 2: Congestion Avoidance 16->17->18->19->20 (rounds 4..8)
    # 3 Dup ACK at cwnd=20 -> ssthresh=10, TCP Reno cwnd=10 (round 9) -> CA 10->11->12->13->14 (rounds 9..13)
    # Timeout at cwnd=14 -> ssthresh=7, cwnd=1 (round 14) -> SS 1->2->4->7 (rounds 14..17) -> CA 7->8->9 (rounds 17..19)
    rounds = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]
    cwnd   = [1, 2, 4, 8, 16, 17, 18, 19, 20, 10, 11, 12, 13, 14, 1, 2, 4, 7, 8, 9]
    ax.plot(rounds, cwnd, color=ACC, linewidth=1.9, marker='o', markersize=3.2, label='cwnd (TCP Reno)')
    ax.plot([0, 8], [16, 16], color=AMBER, linestyle='--', linewidth=1.1, label='ssthresh')
    ax.plot([9, 13], [10, 10], color=AMBER, linestyle='--', linewidth=1.1)
    ax.plot([14, 19], [7, 7], color=AMBER, linestyle='--', linewidth=1.1)
    ax.annotate('3 Dup ACK (cwnd/2)', xy=(8, 20), xytext=(8.6, 22.0),
                arrowprops=dict(arrowstyle='->', color=TRAP, lw=1.0),
                fontsize=6.2, color=TRAP, fontweight='bold')
    ax.annotate('Timeout (cwnd=1)', xy=(13, 14), xytext=(12.2, 17.5),
                arrowprops=dict(arrowstyle='->', color=TRAP, lw=1.0),
                fontsize=6.2, color=TRAP, fontweight='bold')
    ax.set_xlim(-0.3, 19.6)
    ax.set_ylim(0, 24.5)
    ax.set_xticks(range(0, 20, 2))
    ax.legend(fontsize=6.4, frameon=True, facecolor='#FFFFFF', edgecolor='#DDD', loc='upper left')
    ax.set_title('TCP Reno Congestion Control (AIMD)', fontsize=7.6, color=DARK, fontweight='bold', pad=4)
    return prefix_svg_ids(pc.to_svg(aria_label='TCP Reno cwnd versus RTT showing Slow Start, Congestion Avoidance, 3 Dup ACK, and Timeout'), 'cn_cwnd')


def make_security_flow() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.g.attr(nodesep='0.28', ranksep='0.44')
    f.node('MSG', 'Plaintext M', fillcolor='#F4F3FA', color=SLATE, fontcolor='#1D1C1A')
    f.node('HASH', 'Hash h = H(M)\n(Integrity)', fillcolor='#E2F1EA', color=OK, fontcolor='#14543E')
    f.node('SIGN', 'Sign with\nSender PrivKey\n(Auth + Non-rep.)', highlight=True)
    f.node('ENC', 'Encrypt with\nSession Key K\n(Confidentiality)', fillcolor=SOFT, color=ACC, fontcolor=DARK)
    f.node('RCV', 'Receiver\nDecrypt & Verify\nwith PubKey', fillcolor='#FBEBDB', color=AMBER, fontcolor='#7C3A07')
    f.edge('MSG', 'HASH', 'digest')
    f.edge('HASH', 'SIGN', 'RSA sign')
    f.edge('SIGN', 'ENC', 'M || sig')
    f.edge('ENC', 'RCV', 'TLS / IPSec')
    return prefix_svg_ids(f.to_svg(aria_label='Digital signature and symmetric encryption flow in network security'), 'cn_sec')


def main():
    out_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_cs', 'figs', 'cs-computer-networks.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    figs = {
        'conceptMap': make_concept_map(),
        'osiStack': make_osi_stack(),
        'slidingWindowPlot': make_sliding_window_plot(),
        'cidrLpm': make_cidr_lpm(),
        'tcpHandshake': make_tcp_handshake(),
        'tcpCwndPlot': make_tcp_cwnd_plot(),
        'securityFlow': make_security_flow(),
    }
    with open(out_path, 'w', encoding='utf-8') as fp:
        fp.write('// Auto-generated by tools/notes/gen_gate_cs_cn_figs.py\n')
        for name, svg in figs.items():
            escaped = svg.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
            fp.write(f'export const {name} = `{escaped}`\n\n')
    print(f'Wrote {len(figs)} diagrams to {out_path}')


if __name__ == '__main__':
    main()
