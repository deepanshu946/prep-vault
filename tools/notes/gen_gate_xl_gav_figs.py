#!/opt/anaconda3/bin/python3
"""
Generate deterministic vector figures for GATE XL General Aptitude Ch 03:
Verbal Aptitude (theme: indigo).
Outputs: tools/notes/sheets/gate_xl/figs/apt-verbal.mjs
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='indigo', rankdir='LR')
    f.node('G', 'Grammar Core\nS–V Agreement\nTenses · Modifiers', highlight=True)
    f.node('U', 'Usage & Mechanics\nPrepositions · Articles\nVoice · Speech')
    f.node('V', 'Vocabulary\nRoots · Confusables\nIdioms · Analogies')
    f.node('R', 'Comprehension\nMain Idea · Tone\nInference · Ordering', highlight=True)
    f.edge('G', 'U', 'sentence structure')
    f.edge('U', 'V', 'word choice')
    f.edge('V', 'R', 'passage logic')
    return f.to_svg(aria_label='Verbal Aptitude concept map from grammar to reading comprehension')


def make_tense_timeline() -> str:
    return '''<svg viewBox="0 0 640 218" role="img" aria-label="English Tense Timeline across Past, Present, and Future for Simple, Continuous, Perfect, and Perfect Continuous aspects">
  <rect x="4" y="4" width="632" height="210" rx="8" fill="#F6F7FC" stroke="#3F51B5" stroke-width="1.2"/>
  <!-- Column headers -->
  <rect x="132" y="16" width="152" height="24" rx="5" fill="#E8EAF6" stroke="#3F51B5" stroke-width="1"/>
  <text x="208" y="32" class="lbb" text-anchor="middle" fill="#283593" font-size="11">PAST (before now)</text>
  <rect x="296" y="16" width="152" height="24" rx="5" fill="#3F51B5"/>
  <text x="372" y="32" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700" font-family="system-ui, sans-serif">PRESENT (now)</text>
  <rect x="460" y="16" width="152" height="24" rx="5" fill="#E8EAF6" stroke="#3F51B5" stroke-width="1"/>
  <text x="536" y="32" class="lbb" text-anchor="middle" fill="#283593" font-size="11">FUTURE (after now)</text>

  <!-- Main horizontal arrow guide -->
  <line x1="132" y1="50" x2="608" y2="50" stroke="#7986CB" stroke-width="1.5"/>
  <polygon points="614,50 605,46 605,54" fill="#3F51B5"/>
  <line x1="372" y1="42" x2="372" y2="202" stroke="#3F51B5" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.55"/>

  <!-- Row 1: Simple -->
  <text x="20" y="79" class="lbb" fill="#283593" font-size="10.5">Simple</text>
  <text x="20" y="92" class="lbs" fill="#5C6BC0" font-size="8.5">fact / habit / point</text>
  <circle cx="208" cy="80" r="5" fill="#3F51B5"/>
  <text x="208" y="96" class="lbs" text-anchor="middle" fill="#263238" font-size="8.5">V₂ (worked)</text>
  <circle cx="372" cy="80" r="5" fill="#3F51B5"/>
  <text x="372" y="96" class="lbs" text-anchor="middle" fill="#263238" font-size="8.5">V₁ / V₁+s (works)</text>
  <circle cx="536" cy="80" r="5" fill="#3F51B5"/>
  <text x="536" y="96" class="lbs" text-anchor="middle" fill="#263238" font-size="8.5">will + V₁ (will work)</text>

  <!-- Row divider -->
  <line x1="16" y1="106" x2="618" y2="106" stroke="#C5CAE9" stroke-width="0.9"/>

  <!-- Row 2: Continuous -->
  <text x="20" y="123" class="lbb" fill="#283593" font-size="10.5">Continuous</text>
  <text x="20" y="136" class="lbs" fill="#5C6BC0" font-size="8.5">ongoing action</text>
  <path d="M174,124 Q182,118 190,124 T206,124 T222,124 T238,124" fill="none" stroke="#3949AB" stroke-width="2.2"/>
  <text x="208" y="139" class="lbs" text-anchor="middle" fill="#263238" font-size="8.5">was/were + V-ing</text>
  <path d="M338,124 Q346,118 354,124 T370,124 T386,124 T402,124" fill="none" stroke="#3949AB" stroke-width="2.2"/>
  <text x="372" y="139" class="lbs" text-anchor="middle" fill="#263238" font-size="8.5">is/am/are + V-ing</text>
  <path d="M502,124 Q510,118 518,124 T534,124 T550,124 T566,124" fill="none" stroke="#3949AB" stroke-width="2.2"/>
  <text x="536" y="139" class="lbs" text-anchor="middle" fill="#263238" font-size="8.5">will be + V-ing</text>

  <!-- Row divider -->
  <line x1="16" y1="148" x2="618" y2="148" stroke="#C5CAE9" stroke-width="0.9"/>

  <!-- Row 3: Perfect -->
  <text x="20" y="165" class="lbb" fill="#283593" font-size="10.5">Perfect</text>
  <text x="20" y="178" class="lbs" fill="#5C6BC0" font-size="8.5">completed before ref.</text>
  <line x1="162" y1="165" x2="210" y2="165" stroke="#5C6BC0" stroke-width="2"/>
  <circle cx="212" cy="165" r="4.5" fill="#1A237E"/>
  <text x="208" y="181" class="lbs" text-anchor="middle" fill="#263238" font-size="8.5">had + V₃</text>
  <line x1="306" y1="165" x2="369" y2="165" stroke="#5C6BC0" stroke-width="2"/>
  <circle cx="372" cy="165" r="4.5" fill="#1A237E"/>
  <text x="372" y="181" class="lbs" text-anchor="middle" fill="#263238" font-size="8.5">has/have + V₃</text>
  <line x1="472" y1="165" x2="533" y2="165" stroke="#5C6BC0" stroke-width="2"/>
  <circle cx="536" cy="165" r="4.5" fill="#1A237E"/>
  <text x="536" y="181" class="lbs" text-anchor="middle" fill="#263238" font-size="8.5">will have + V₃</text>

  <!-- Row divider -->
  <line x1="16" y1="189" x2="618" y2="189" stroke="#C5CAE9" stroke-width="0.9"/>

  <!-- Row 4: Perfect Continuous -->
  <text x="20" y="204" class="lbb" fill="#283593" font-size="10">Perf. Continuous</text>
  <text x="208" y="205" class="lbs" text-anchor="middle" fill="#283593" font-size="8.5">had been + V-ing</text>
  <text x="372" y="205" class="lbs" text-anchor="middle" fill="#283593" font-size="8.5">has/have been + V-ing</text>
  <text x="536" y="205" class="lbs" text-anchor="middle" fill="#283593" font-size="8.5">will have been + V-ing</text>
</svg>'''


def make_rc_elimination_flow() -> str:
    f = FlowSpec(theme='indigo', rankdir='LR')
    f.node('M', '1. Main Idea\nSummarize thesis\nin one line', highlight=True)
    f.node('T', '2. Author Tone\nNeutral · Critical\nCautious · Supportive')
    f.node('S', '3. Scope Check\nMatch exact claim\nto passage lines')
    f.node('E', '4. Eliminate Traps\nDrop extreme, reversal\n& out-of-scope options', highlight=True)
    f.edge('M', 'T', 'attitude')
    f.edge('T', 'S', 'evidence')
    f.edge('S', 'E', 'best fit')
    return f.to_svg(aria_label='Reading comprehension 4-step option elimination flow')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    tense_timeline = make_tense_timeline()
    rc_flow = make_rc_elimination_flow()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'apt-verbal.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_gav_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const tenseTimeline = fig({js_str(tense_timeline)}, 'English Tense Timeline: 12 tense forms mapped across Past, Present, and Future reference points.')\n")
        f.write(f"export const rcEliminationFlow = {js_str(rc_flow)}\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
