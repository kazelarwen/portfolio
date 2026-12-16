import Image from 'next/image'
import { ArrowUpRight, Trophy } from 'lucide-react'
import { quests } from '@/data/portfolio'
import { DialogueBubble, JourneyPath } from '@/components/candy-landscape'
import { QuestCardFrame } from '@/components/quest-card-frame'

function QuestCard({ quest, number }: { quest: (typeof quests)[number]; number: number }) {
  return (
    <QuestCardFrame>
      {quest.image && <div className="quest-image">
        <Image src={quest.image} alt={quest.alt} fill
          sizes="(max-width: 440px) 90vw, 400px" />
      </div>}
      <div className="quest-copy">
        <p className="pixel eyebrow">Quest {String(number).padStart(2, '0')}</p>
        <h3>{quest.name}</h3>
        <p className="quest-role">{quest.role}</p>
        <p className="quest-description">{quest.description}</p>
        <div className="quest-meta">
          <p className="quest-tools">{(quest.cardTools ?? quest.tools).join(' · ')}</p>
          {quest.award && <p className="quest-award"><Trophy size={14} aria-hidden />{quest.award}</p>}
        </div>
        <div className="actions">
          {quest.links.map(link => (
            <a className="button button-outline quest-link" key={link.href} href={link.href} target="_blank" rel="noreferrer" aria-label={quest.name + ' — ' + link.label}>
              {link.label}<ArrowUpRight size={15} aria-hidden />
            </a>
          ))}
        </div>
      </div>
    </QuestCardFrame>
  )
}

export function QuestLog() {
  return (
    <section id="quests" className="section quests" aria-labelledby="quests-title" tabIndex={-1} data-quests>
      <div className="quest-pin" data-quest-pin>
        <div className="shell quest-content">
          <div className="quest-heading">
            <div>
              <p className="pixel eyebrow">Selected projects</p>
              <h2 id="quests-title" className="stage-title">Quest Log</h2>
            </div>
          </div>
          <div className="quest-viewport" data-quest-viewport>
            <ol className="quest-track" data-quest-track>
              {quests.map((quest, index) => <QuestCard key={quest.name} quest={quest} number={index + 1} />)}
            </ol>
          </div>
        </div>
        <JourneyPath variant="quest" />
        <div className="quest-character-dialogue sprite-position" aria-hidden="true">
          <DialogueBubble>Scroll to explore →</DialogueBubble>
        </div>
        <div className="shell pixel quest-progress" aria-hidden="true">
          <span>Quest <span data-quest-number>01</span> / {String(quests.length).padStart(2, '0')}</span>
          <span className="quest-progress-track"><i /></span>
        </div>
      </div>
    </section>
  )
}
