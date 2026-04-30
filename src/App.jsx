import { useMemo, useState } from 'react';

const filters = [
  {
    id: 'frequency',
    emoji: '🚙',
    title: 'The Subaru Outback Effect',
    technical: 'Frequency illusion',
    question: 'Was this thing probably already happening, and your brain only started flagging it now?',
    helper:
      'Sometimes the world has not changed. Your attention has. Your brain basically opens a search tab and refuses to close it.',
    choices: [
      {
        value: 0,
        label: 'Probably not',
        detail: 'I noticed this before it became emotionally important.',
      },
      {
        value: 1,
        label: 'Maybe',
        detail: 'I might be noticing it more now.',
      },
      {
        value: 2,
        label: 'Yes, absolutely',
        detail: 'This only started glowing after I cared about it.',
      },
    ],
    highLine:
      'Your brain has activated Stalker Mode, but in a non-criminal, attention-based way.',
  },
  {
    id: 'confirmation',
    emoji: '📸',
    title: 'The Hit Collector',
    technical: 'Confirmation bias',
    question: 'Are you counting the spicy evidence and ignoring all the boring non-events?',
    helper:
      'A sign gets stronger when you count the hits and quietly delete the misses like a PR team managing a scandal.',
    choices: [
      {
        value: 0,
        label: 'I counted both',
        detail: 'I can see the hits and the misses.',
      },
      {
        value: 1,
        label: 'A little',
        detail: 'I remember some misses, but the hits feel louder.',
      },
      {
        value: 2,
        label: 'I fear yes',
        detail: 'I have submitted selected screenshots to emotional court.',
      },
    ],
    highLine:
      'Your brain has hidden the rest of the chat history and submitted only the dramatic screenshots.',
  },
  {
    id: 'apophenia',
    emoji: '✨',
    title: 'The Constellation Maker',
    technical: 'Apophenia',
    question: 'Are these events actually connected, or are you drawing glitter pen lines between separate chaos?',
    helper:
      'The events can all be real without forming a prophecy. Three dots are not automatically a constellation.',
    choices: [
      {
        value: 0,
        label: 'Actually connected',
        detail: 'One event clearly caused or explains the others.',
      },
      {
        value: 1,
        label: 'Loosely connected',
        detail: 'There might be a link, but it is not super solid.',
      },
      {
        value: 2,
        label: 'Emotionally connected',
        detail: 'They mostly connect because they all hit the same feeling.',
      },
    ],
    highLine:
      'This may be less message from the universe and more PowerPoint presentation created by your nervous system.',
  },
  {
    id: 'priming',
    emoji: '🌧️',
    title: 'The Feelings Filter',
    technical: 'Emotional priming',
    question: 'Are you noticing this because your feelings are already standing at the window in a dressing gown?',
    helper:
      'Heartbreak, hope, anxiety, guilt, loneliness, and uncertainty all make coincidences look like they are wearing a tiny crown.',
    choices: [
      {
        value: 0,
        label: 'I feel pretty calm',
        detail: 'This does not feel emotionally loaded.',
      },
      {
        value: 1,
        label: 'Somewhat activated',
        detail: 'I care about it, but I am not fully possessed.',
      },
      {
        value: 2,
        label: 'Very activated',
        detail: 'I want this to mean something. A lot.',
      },
    ],
    highLine:
      'Your emotional weather is currently cloudy with a chance of texting.',
  },
];

const actionOptions = [
  'Text or contact someone',
  'Check their socials',
  'Make a big decision',
  'Treat it as fate',
  'Just calm down and understand it',
];

const emergencyOptions = [
  {
    id: 'text',
    title: 'Text someone I probably should not text',
    emoji: '📱',
    verdict: 'Put the Phone Down, Babe',
    line: 'The universe has not been approved as a communications adviser.',
  },
  {
    id: 'socials',
    title: 'Check their socials like an unpaid detective',
    emoji: '🕵️',
    verdict: 'Step Away from the Search Bar',
    line: 'No healing journey has ever begun with “just one quick look.”',
  },
  {
    id: 'decision',
    title: 'Make a big decision based on a sign',
    emoji: '⚖️',
    verdict: 'The Vibes Are Not a Board Meeting',
    line: 'Feelings can attend the meeting, but they cannot be the only vote.',
  },
  {
    id: 'spiral',
    title: 'Spiral professionally',
    emoji: '🌀',
    verdict: 'Spiral Paused for Maintenance',
    line: 'Your brain is buffering. Please feed, water, and reboot the user.',
  },
];

function getResult(total, action) {
  const riskyAction = action === 'Text or contact someone' || action === 'Check their socials';

  if (riskyAction && total >= 3) {
    return {
      label: 'Put the Phone Down, Babe',
      badge: 'Do Not Text Mode',
      tone: 'danger',
      summary:
        'The feeling is real, but the sign is not strong enough to justify immediate contact.',
      action:
        'Write it in Notes. Do not send it. Re-check tomorrow after sleep, food, water, and at least one song that is not emotionally cursed.',
    };
  }

  if (total <= 2) {
    return {
      label: 'Suspicious Enough to Investigate',
      badge: 'Possible pattern',
      tone: 'calm',
      summary:
        'This might be more than random, but it still needs evidence that is not powered entirely by vibes.',
      action:
        'Gather more information. Do not make a major decision yet. Let the pattern audition before giving it the role of destiny.',
    };
  }

  if (total <= 5) {
    return {
      label: 'A Feeling Wearing a Detective Hat',
      badge: 'Emotionally meaningful, factually shaky',
      tone: 'warm',
      summary:
        'This probably means something emotionally. It may not mean something externally.',
      action:
        'Ask what feeling the sign is pointing to. Wanting reassurance is valid. Treating Instagram as a licensed oracle is optional and discouraged.',
    };
  }

  return {
    label: 'The Universe Has Been Removed as a Witness',
    badge: 'Probably coincidence',
    tone: 'funny',
    summary:
      'This looks more like attention, emotion, and selective evidence than a reliable sign.',
    action:
      'Wait before acting. Your feelings are real. The evidence is currently in a costume.',
  };
}

function Landing({ onChoose }) {
  return (
    <main className="screen landing-screen">
      <section className="hero-card">
        <p className="eyebrow">A tiny reality-check tool</p>
        <h1>Pattern or Coincidence?</h1>
        <p className="hero-copy">
          For signs, spirals, soft-launch delusions, and moments when the universe is being suspiciously dramatic.
        </p>
        <div className="hero-note">
          Your feelings are valid. Your evidence may be wearing fake eyelashes.
        </div>
      </section>

      <section className="choice-grid">
        <button className="mode-card emergency" onClick={() => onChoose('emergency')}>
          <span className="mode-emoji">🚨</span>
          <span className="mode-title">Emergency Reality Check</span>
          <span className="mode-copy">For when you are about to text, stalk, decide, or spiral.</span>
        </button>

        <button className="mode-card scanner" onClick={() => onChoose('scanner')}>
          <span className="mode-emoji">🔍</span>
          <span className="mode-title">Investigate the Sign</span>
          <span className="mode-copy">Run the four filters and see what your brain is doing.</span>
        </button>
      </section>

      <p className="tiny-disclaimer">
        Friend tool, not a therapist. If you feel unsafe or at risk of harming yourself, contact local emergency support now.
      </p>
    </main>
  );
}

function EmergencyMode({ onHome }) {
  const [selected, setSelected] = useState(null);
  const current = emergencyOptions.find((item) => item.id === selected);

  if (current) {
    return (
      <main className="screen">
        <button className="text-button" onClick={() => setSelected(null)}>← Back</button>

        <section className="result-card urgent-card">
          <div className="result-emoji">{current.emoji}</div>
          <p className="result-badge">Emergency Reality Check</p>
          <h1>{current.verdict}</h1>
          <p className="large-copy">{current.line}</p>

          <div className="plan-card">
            <h2>The 10-minute anti-chaos plan</h2>
            <ol>
              <li>Put the phone on a neutral surface. Not in your hand. Your hand is biased.</li>
              <li>Drink water. We cannot make fate-based decisions while dehydrated.</li>
              <li>Write the message or theory in Notes, not to the person.</li>
              <li>Send a screenshot to a trusted friend if needed. Preferably the mean-but-loving one.</li>
              <li>Re-check in 24 hours. If it is still wise tomorrow, it will survive the night.</li>
            </ol>
          </div>

          <div className="friend-message">
            “I love you. I believe your feelings. I do not currently believe the Woolies playlist has divine authority.”
          </div>
        </section>

        <button className="primary-button" onClick={onHome}>Start over</button>
      </main>
    );
  }

  return (
    <main className="screen">
      <button className="text-button" onClick={onHome}>← Home</button>
      <section className="page-heading">
        <p className="eyebrow">Emergency mode</p>
        <h1>Are you about to do something emotionally expensive?</h1>
        <p>Pick the closest option. No judgment. We have all been in the group chat courtroom.</p>
      </section>

      <section className="stack">
        {emergencyOptions.map((item) => (
          <button key={item.id} className="emergency-option" onClick={() => setSelected(item.id)}>
            <span>{item.emoji}</span>
            <strong>{item.title}</strong>
          </button>
        ))}
      </section>
    </main>
  );
}

function ScannerMode({ onHome }) {
  const [step, setStep] = useState(0);
  const [story, setStory] = useState('');
  const [meaning, setMeaning] = useState('');
  const [action, setAction] = useState(actionOptions[0]);
  const [answers, setAnswers] = useState({});

  const total = useMemo(
    () => Object.values(answers).reduce((sum, value) => sum + Number(value || 0), 0),
    [answers]
  );

  const result = getResult(total, action);
  const currentFilter = filters[step - 1];
  const allAnswered = filters.every((filter) => answers[filter.id] !== undefined);

  function reset() {
    setStep(0);
    setStory('');
    setMeaning('');
    setAction(actionOptions[0]);
    setAnswers({});
  }

  if (step === filters.length + 1) {
    const highFilters = filters.filter((filter) => Number(answers[filter.id]) === 2);

    return (
      <main className="screen">
        <button className="text-button" onClick={() => setStep(filters.length)}>← Back</button>

        <section className={`result-card ${result.tone}`}>
          <p className="result-badge">{result.badge}</p>
          <h1>{result.label}</h1>
          <p className="large-copy">{result.summary}</p>

          <div className="score-meter" aria-label={`Coincidence risk score ${total} out of 8`}>
            <div className="score-topline">
              <span>Coincidence risk</span>
              <strong>{total}/8</strong>
            </div>
            <div className="meter-track">
              <div className="meter-fill" style={{ width: `${(total / 8) * 100}%` }} />
            </div>
          </div>

          <div className="result-section">
            <h2>What this probably means</h2>
            <p>
              This may be pointing to a real feeling: wanting closure, certainty, reassurance, comfort, permission, or proof that the thing mattered.
            </p>
          </div>

          <div className="result-section">
            <h2>What it does not automatically mean</h2>
            <p>
              It does not automatically mean fate is involved. It does not automatically mean you should act tonight. It does not automatically mean Instagram has become a licensed spiritual adviser.
            </p>
          </div>

          {highFilters.length > 0 && (
            <div className="result-section">
              <h2>Filters that lit up</h2>
              <div className="mini-list">
                {highFilters.map((filter) => (
                  <article key={filter.id} className="mini-card">
                    <span>{filter.emoji}</span>
                    <div>
                      <strong>{filter.title}</strong>
                      <p>{filter.highLine}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          <div className="decision-box">
            <h2>The final question</h2>
            <p>
              Would you still want to do this if the sign had not happened?
            </p>
            <p className="decision-rule">
              If yes, decide based on real reasons. If no, the sign is doing too much unpaid labour.
            </p>
          </div>

          <div className="plan-card">
            <h2>Recommended action</h2>
            <p>{result.action}</p>
          </div>
        </section>

        <div className="button-row">
          <button className="secondary-button" onClick={reset}>Scan another sign</button>
          <button className="primary-button" onClick={onHome}>Home</button>
        </div>
      </main>
    );
  }

  if (currentFilter) {
    return (
      <main className="screen">
        <button className="text-button" onClick={() => setStep(step - 1)}>← Back</button>

        <section className="filter-card">
          <div className="progress-line">
            <span>Filter {step} of {filters.length}</span>
            <span>{total}/8 so far</span>
          </div>

          <div className="filter-icon">{currentFilter.emoji}</div>
          <p className="eyebrow">{currentFilter.technical}</p>
          <h1>{currentFilter.title}</h1>
          <p className="filter-question">{currentFilter.question}</p>
          <p className="filter-helper">{currentFilter.helper}</p>

          <div className="answer-stack">
            {currentFilter.choices.map((choice) => (
              <button
                key={choice.value}
                className={`answer-button ${answers[currentFilter.id] === choice.value ? 'selected' : ''}`}
                onClick={() => setAnswers((current) => ({ ...current, [currentFilter.id]: choice.value }))}
              >
                <span className="answer-label">{choice.label}</span>
                <span className="answer-detail">{choice.detail}</span>
              </button>
            ))}
          </div>

          <button
            className="primary-button"
            disabled={answers[currentFilter.id] === undefined}
            onClick={() => setStep(step + 1)}
          >
            {step === filters.length ? 'Show me the verdict' : 'Next filter'}
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="screen">
      <button className="text-button" onClick={onHome}>← Home</button>

      <section className="page-heading">
        <p className="eyebrow">Sign scanner</p>
        <h1>What did the universe allegedly do?</h1>
        <p>Tell the story. Be dramatic if needed. This is a safe space for suspicious coincidences.</p>
      </section>

      <section className="form-card">
        <label htmlFor="story">The “sign”</label>
        <textarea
          id="story"
          value={story}
          onChange={(event) => setStory(event.target.value)}
          placeholder="Example: I saw him at the gym, heard our song at Woolies, then Instagram showed me a quote about soulmates..."
        />

        <label htmlFor="meaning">What does your brain think it means?</label>
        <textarea
          id="meaning"
          value={meaning}
          onChange={(event) => setMeaning(event.target.value)}
          placeholder="Example: Maybe I should text him. Maybe this is fate. Maybe the universe is being messy."
        />

        <label htmlFor="action">What are you tempted to do?</label>
        <select id="action" value={action} onChange={(event) => setAction(event.target.value)}>
          {actionOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>

        <button
          className="primary-button"
          disabled={!story.trim() || !meaning.trim()}
          onClick={() => setStep(1)}
        >
          Proceed to the vibe investigation
        </button>
      </section>

      {allAnswered && <p className="tiny-disclaimer">Previous scan saved in this session only. Your chaos remains local.</p>}
    </main>
  );
}

export default function App() {
  const [mode, setMode] = useState('landing');

  if (mode === 'emergency') {
    return <EmergencyMode onHome={() => setMode('landing')} />;
  }

  if (mode === 'scanner') {
    return <ScannerMode onHome={() => setMode('landing')} />;
  }

  return <Landing onChoose={setMode} />;
}
