'use client';

import { useState } from 'react';
import { part1 } from '@/data/content-part1';
import { part2 } from '@/data/content-part2';
import { part3 } from '@/data/content-part3';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import TableOfContents from '@/components/layout/TableOfContents';
import Section from '@/components/content/Section';
import SubSection from '@/components/content/SubSection';
import ComparisonCard from '@/components/content/ComparisonCard';
import QABlock from '@/components/content/QABlock';
import TipBox from '@/components/content/TipBox';
import ProgressBar from '@/components/common/ProgressBar';
import ScrollToTop from '@/components/common/ScrollToTop';

const tocItems = [
  { id: 'disclaimer', title: '면책 조항', level: 1 },
  { id: 'introduction', title: '서론', level: 1 },
  { id: 'before-you-ask', title: '질문하기 전에', level: 1 },
  { id: 'when-you-ask', title: '질문할 때', level: 1 },
  { id: 'choose-forum', title: '포럼을 신중하게 선택하세요', level: 2 },
  { id: 'stack-overflow', title: 'Stack Overflow', level: 2 },
  { id: 'web-irc-forums', title: '웹 포럼과 IRC', level: 2 },
  { id: 'mailing-lists', title: '프로젝트 메일링 리스트', level: 2 },
  { id: 'subject-headers', title: '의미 있는 제목 사용', level: 2 },
  { id: 'easy-to-reply', title: '답장하기 쉽게', level: 2 },
  { id: 'write-clearly', title: '명확하게 작성하세요', level: 2 },
  { id: 'accessible-formats', title: '접근 가능한 형식', level: 2 },
  { id: 'be-precise', title: '정확하고 상세하게', level: 2 },
  { id: 'volume-not-precision', title: '양은 정밀함이 아닙니다', level: 2 },
  { id: 'dont-claim-bug', title: '버그 주장 주의', level: 2 },
  { id: 'grovelling', title: '비굴함은 숙제를 대신하지 않습니다', level: 2 },
  { id: 'describe-symptoms', title: '증상을 설명하세요', level: 2 },
  { id: 'chronological-order', title: '시간순으로 설명', level: 2 },
  { id: 'describe-goal', title: '목표를 설명하세요', level: 2 },
  { id: 'dont-ask-private', title: '개인 이메일 요청 금지', level: 2 },
  { id: 'be-explicit', title: '질문을 명확하게', level: 2 },
  { id: 'asking-about-code', title: '코드에 대해 질문할 때', level: 2 },
  { id: 'dont-post-homework', title: '숙제 질문 금지', level: 2 },
  { id: 'prune-pointless', title: '무의미한 질문 제거', level: 2 },
  { id: 'dont-flag-urgent', title: '긴급 표시 금지', level: 2 },
  { id: 'courtesy', title: '예의는 도움이 됩니다', level: 2 },
  { id: 'followup', title: '해결 후 후속 메모', level: 2 },
  { id: 'how-to-interpret', title: '답변을 해석하는 법', level: 1 },
  { id: 'rtfm-stfw', title: 'RTFM과 STFW', level: 2 },
  { id: 'if-you-dont-understand', title: '이해하지 못하겠다면', level: 2 },
  { id: 'dealing-with-rudeness', title: '무례함에 대처하기', level: 2 },
  { id: 'not-reacting-like-loser', title: '루저처럼 반응하지 않기', level: 1 },
  { id: 'questions-not-to-ask', title: '하지 말아야 할 질문들', level: 1 },
  { id: 'good-and-bad', title: '좋은 질문과 나쁜 질문', level: 1 },
  { id: 'cant-get-answer', title: '답변을 얻을 수 없다면', level: 1 },
  { id: 'how-to-answer', title: '도움이 되는 방식으로 답변하는 법', level: 1 },
  { id: 'acknowledgements', title: '감사의 말', level: 1 },
];

export default function Home() {
  const [isTocOpen, setIsTocOpen] = useState(false);

  return (
    <>
      <ProgressBar />
      <Header onMenuToggle={() => setIsTocOpen(!isTocOpen)} />

      <div className="pt-[calc(3px+3.5rem)] min-h-screen lg:grid lg:grid-cols-[250px_1fr] gap-8 max-w-7xl mx-auto">
        <TableOfContents
          items={tocItems}
          isOpen={isTocOpen}
          onClose={() => setIsTocOpen(false)}
        />

        <main className="max-w-3xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          {/* Disclaimer */}
          <Section id={part1.disclaimer.id} title={part1.disclaimer.title}>
            {part1.disclaimer.paragraphs.map((p, i) => (
              <p key={i} className="mb-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </Section>

          {/* Introduction */}
          <Section id={part1.introduction.id} title={part1.introduction.title}>
            {part1.introduction.paragraphs.map((p, i) => (
              <p key={i} className="mb-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: p }} />
            ))}
            <TipBox type="tip" title="핵심 포인트">
              <p>좋은 질문은 자극이자 선물입니다. 똑똑하고, 자신감 있고, 단서를 가진 사람이 단지 하나의 특정 문제에 대해 도움이 필요한 것처럼 질문하세요.</p>
            </TipBox>
          </Section>

          {/* Before You Ask */}
          <Section id={part1.beforeYouAsk.id} title={part1.beforeYouAsk.title}>
            <p className="mb-4 leading-relaxed">{part1.beforeYouAsk.paragraphs[0]}</p>
            <ol className="list-decimal list-inside mb-6 space-y-2 bg-surface rounded-lg p-4">
              {part1.beforeYouAsk.steps.map((step, i) => (
                <li key={i} className="leading-relaxed">{step}</li>
              ))}
            </ol>
            <TipBox type="warning" title="주의">
              <p>질문하기 전에 위의 단계들을 반드시 수행하세요. 이를 건너뛰면 무시당하거나 &quot;루저&quot;로 낙인찍힐 수 있습니다.</p>
            </TipBox>
            {part1.beforeYouAsk.paragraphs.slice(1).map((p, i) => (
              <p key={i} className="mb-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </Section>

          {/* When You Ask */}
          <Section id={part2.whenYouAsk.id} title={part2.whenYouAsk.title}>
            {part2.whenYouAsk.subsections.map((sub) => (
              <SubSection key={sub.id} id={sub.id} title={sub.title}>
                {sub.paragraphs.map((p, i) => (
                  <p key={i} className="mb-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: p }} />
                ))}
                {'bullets' in sub && sub.bullets && (
                  <ul className="list-disc list-inside mb-4 space-y-1 bg-surface rounded-lg p-4">
                    {sub.bullets.map((b: string, i: number) => (
                      <li key={i} className="leading-relaxed">{b}</li>
                    ))}
                  </ul>
                )}
                {'comparisons' in sub && sub.comparisons && sub.comparisons.map((c: { bad: { label: string; content: string }; good: { label: string; content: string } }, i: number) => (
                  <ComparisonCard key={i} bad={c.bad} good={c.good} />
                ))}
              </SubSection>
            ))}
          </Section>

          {/* How To Interpret Answers */}
          <Section id={part3.howToInterpret.id} title={part3.howToInterpret.title}>
            {part3.howToInterpret.subsections.map((sub) => (
              <SubSection key={sub.id} id={sub.id} title={sub.title}>
                {sub.paragraphs.map((p, i) => (
                  <p key={i} className="mb-4 leading-relaxed">{p}</p>
                ))}
              </SubSection>
            ))}
          </Section>

          {/* Not Reacting Like a Loser */}
          <Section id={part3.notReactingLikeLoser.id} title={part3.notReactingLikeLoser.title}>
            {part3.notReactingLikeLoser.paragraphs.map((p, i) => (
              <p key={i} className="mb-4 leading-relaxed">{p}</p>
            ))}
          </Section>

          {/* Questions Not To Ask */}
          <Section id={part3.questionsNotToAsk.id} title={part3.questionsNotToAsk.title}>
            <p className="mb-6 leading-relaxed">{part3.questionsNotToAsk.intro}</p>
            {part3.questionsNotToAsk.items.map((item, i) => (
              <QABlock key={i} question={item.question} answer={item.answer} />
            ))}
          </Section>

          {/* Good and Bad Questions */}
          <Section id={part3.goodAndBad.id} title={part3.goodAndBad.title}>
            <p className="mb-6 leading-relaxed">{part3.goodAndBad.intro}</p>
            {part3.goodAndBad.comparisons.map((c, i) => (
              <ComparisonCard key={i} bad={c.bad} good={c.good} />
            ))}
          </Section>

          {/* Can't Get An Answer */}
          <Section id={part3.cantGetAnswer.id} title={part3.cantGetAnswer.title}>
            {part3.cantGetAnswer.paragraphs.map((p, i) => (
              <p key={i} className="mb-4 leading-relaxed">{p}</p>
            ))}
          </Section>

          {/* How To Answer */}
          <Section id={part3.howToAnswer.id} title={part3.howToAnswer.title}>
            {part3.howToAnswer.paragraphs.map((p, i) => (
              <p key={i} className="mb-4 leading-relaxed">{p}</p>
            ))}
          </Section>

          {/* Acknowledgements */}
          <Section id={part3.acknowledgements.id} title={part3.acknowledgements.title}>
            {part3.acknowledgements.paragraphs.map((p, i) => (
              <p key={i} className="mb-4 leading-relaxed">{p}</p>
            ))}
          </Section>
        </main>
      </div>

      <Footer />
      <ScrollToTop />
    </>
  );
}
