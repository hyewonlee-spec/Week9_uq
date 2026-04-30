import { useMemo, useRef, useState, useEffect } from 'react';

const filters = [
  {
    id: 'frequency',
    emoji: '🚙',
    title: 'The Subaru Outback Effect',
    technical: 'Frequency illusion',
    question: 'Was this thing probably already happening, and your brain only started flagging it now?',
    quickIntro:
      'First filter: did the world suddenly change, or did your brain open a search tab and refuse to close it?',
    choices: [
      {
        value: 0,
        label: 'Not really',
        detail: 'I noticed it before it became emotionally important.',
        reply: 'Okay, good. Your brain may not be doing the full Subaru dealership experience here.',
      },
      {
        value: 1,
        label: 'Maybe',
        detail: 'I might be noticing it more now.',
        reply: 'Reasonable. The attention filter may be turned up, but not necessarily blasting.',
      },
      {
        value: 2,
        label: 'Yes, absolutely',
        detail: 'This only started glowing after I cared about it.',
        reply:
          'Noted. Your brain has activated Stalker Mode, but in a non-criminal, attention-based way.',
      },
    ],
  },
  {
    id: 'confirmation',
    emoji: '📸',
    title: 'The Hit Collector',
    technical: 'Confirmation bias',
    question: 'Are you counting the spicy evidence and ignoring all the boring non-events?',
    quickIntro:
      'Second filter: are we counting every hit, but quietly deleting the misses like a PR team managing a scandal?',
    choices: [
      {
        value: 0,
        label: 'I counted both',
        detail: 'I can see the hits and the misses.',
        reply: 'Excellent. We love a full evidence folder. Very emotionally mature. Annoying, but mature.',
      },
      {
        value: 1,
        label: 'A little',
        detail: 'The hits feel louder than the misses.',
        reply: 'Fair. The hits are wearing sequins. The misses are in beige. That affects attention.',
      },
      {
        value: 2,
        label: 'I fear yes',
        detail: 'I have submitted selected screenshots to emotional court.',
        reply:
          'Your brain has hidden the rest of the chat history and submitted only the dramatic screenshots.',
      },
    ],
  },
  {
    id: 'apophenia',
    emoji: '✨',
    title: 'The Constellation Maker',
    technical: 'Apophenia',
    question: 'Are these events actually connected, or are you drawing glitter pen lines between separate chaos?',
    quickIntro:
      'Third filter: are the dots actually connected, or has your nervous system made a PowerPoint?',
    choices: [
      {
        value: 0,
        label: 'Actually connected',
        detail: 'One event clearly caused or explains the others.',
        reply: 'Okay, this dot has met the other dot in real life. We respect that.',
      },
      {
        value: 1,
        label: 'Loosely connected',
        detail: 'There might be a link, but it is not super solid.',
        reply: 'Loose connection noted. Not fake, but not yet “the universe has filed paperwork.”',
      },
      {
        value: 2,
        label: 'Emotionally connected',
        detail: 'They mostly connect because they all hit the same feeling.',
        reply:
          'This may be less message from the universe and more PowerPoint presentation created by your nervous system.',
      },
    ],
  },
  {
    id: 'priming',
    emoji: '🌧️',
    title: 'The Feelings Filter',
    technical: 'Emotional priming',
    question: 'Are you noticing this because your feelings are already standing at the window in a dressing gown?',
    quickIntro:
      'Final filter: are your feelings making the sign louder, brighter, and legally suspicious?',
    choices: [
      {
        value: 0,
        label: 'Pretty calm',
        detail: 'This does not feel emotionally loaded.',
        reply: 'Lovely. Calm brain has entered the chat, wearing sensible shoes.',
      },
      {
        value: 1,
        label: 'Somewhat activated',
        detail: 'I care about it, but I am not fully possessed.',
        reply: 'Some feelings present. They may attend the meeting, but they do not get all the votes.',
      },
      {
        value: 2,
        label: 'Very activated',
        detail: 'I want this to mean something. A lot.',
        reply: 'Your emotional weather is currently cloudy with a chance of texting.',
      },
    ],
  },
];

const actionOptions = [
  'Text or contact someone',
  'Check their socials',
  'Make a big decision',
  'Treat it as fate',
  'Just understand the feeling',
];

const emergencyOptions = [
  {
    id: 'text',
    label: 'I want to text them',
    verdict: 'Put the Phone Down, Babe',
    line: 'The universe has not been approved as a communications adviser.',
  },
  {
    id: 'socials',
    label: 'I want to check socials',
    verdict: 'Step Away from the Search Bar',
    line: 'No healing journey has ever begun with “just one quick look.”',
  },
  {
    id: 'decision',
    label: 'I want to make a big decision',
    verdict: 'The Vibes Are Not a Board Meeting',
    line: 'Feelings can attend the meeting, but they cannot be the only vote.',
  },
  {
    id: 'spiral',
    label: 'I am spiralling professionally',
    verdict: 'Spiral Paused for Maintenance',
    line: 'Your brain is buffering. Please feed, water, and reboot the user.',
  },
];

const demoTexts = [
  'I saw Marcus at the gym, then heard our song at Woolies, then Instagram showed me a quote about people coming back. Is that a sign?',
  'I chose the baby name Isla and now I see it everywhere. Is that the universe voting?',
  'I learned a new word yesterday and heard it three times today. Suspicious or am I just annoying now?',
  'I want to buy a Subaru Outback and suddenly every car is a Subaru Outback. Is Subaru haunting me?',
];

const starterMessages = [
  {
    id: 'starter-1',
    sender: 'bot',
    text: 'Hey babe. Send me the suspicious coincidence and I’ll tell you whether it is a sign, a pattern, or your brain wearing a tiny detective hat.',
  },
  {
    id: 'starter-2',
    sender: 'bot',
    text: 'I will be kind. I will also not let the Woolies playlist become your spiritual adviser.',
  },
];

function makeId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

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
      friendLine:
        'I believe your pain. I do not currently believe the universe has been granted permission to use your phone.',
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
      friendLine:
        'Interesting. Not guilty, not innocent. The coincidence has been released pending further investigation.',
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
      friendLine:
        'The feeling is real. The evidence is currently wearing fake eyelashes.',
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
    friendLine:
      'Babe, three dots are not automatically a constellation. Sometimes they are just dots with excellent PR.',
  };
}

function getSoftRead(signText) {
  const text = signText.toLowerCase();

  if (text.includes('ex') || text.includes('song') || text.includes('text') || text.includes('marcus')) {
    return 'This smells emotionally expensive, so we are going to scan it gently and absolutely not let a playlist make life choices.';
  }

  if (text.includes('baby') || text.includes('name') || text.includes('isla')) {
    return 'This sounds meaningful, but baby names are allowed to feel magical without being legally binding evidence from the universe.';
  }

  if (text.includes('car') || text.includes('subaru') || text.includes('outback')) {
    return 'Classic Subaru Outback Effect. Your brain may have opened a car-themed search tab.';
  }

  if (text.includes('word') || text.includes('heard') || text.includes('learned')) {
    return 'New word glow is real. Once your brain learns a thing, it starts pointing at it like a toddler at a plane.';
  }

  return 'Okay. I believe that it felt weird. Now we check whether weird means meaningful, or whether your brain is just connecting dots with glitter glue.';
}

function App() {
  const [messages, setMessages] = useState(starterMessages);
  const [input, setInput] = useState('');
  const [stage, setStage] = useState('idle');
  const [scan, setScan] = useState({ sign: '', meaning: '', action: '', scores: {} });
  const [filterIndex, setFilterIndex] = useState(0);
  const listRef = useRef(null);

  const quickReplies = useMemo(() => {
    if (stage === 'idle') {
      return [
        { label: 'Scan a sign', value: 'scan' },
        { label: 'Emergency: stop me', value: 'emergency' },
        { label: 'Use an example', value: 'demo' },
      ];
    }

    if (stage === 'emergency') {
      return emergencyOptions.map((item) => ({ label: item.label, value: item.id }));
    }

    if (stage === 'demo') {
      return demoTexts.map((text, index) => ({ label: `Example ${index + 1}`, value: text }));
    }

    if (stage === 'action') {
      return actionOptions.map((action) => ({ label: action, value: action }));
    }

    if (stage === 'filter') {
      return filters[filterIndex].choices.map((choice) => ({
        label: choice.label,
        sublabel: choice.detail,
        value: choice.value,
      }));
    }

    if (stage === 'result') {
      return [
        { label: 'Scan another sign', value: 'restart' },
        { label: 'Emergency: stop me', value: 'emergency' },
      ];
    }

    return [];
  }, [stage, filterIndex]);

  useEffect(() => {
    const node = listRef.current;
    if (!node) return;
    node.scrollTop = node.scrollHeight;
  }, [messages, quickReplies]);

  function addMessage(sender, text, extra = {}) {
    setMessages((current) => [...current, { id: makeId(), sender, text, ...extra }]);
  }

  function addBotSequence(items) {
    setMessages((current) => [
      ...current,
      ...items.map((item) => ({ id: makeId(), sender: 'bot', ...item })),
    ]);
  }

  function resetChat() {
    setScan({ sign: '', meaning: '', action: '', scores: {} });
    setFilterIndex(0);
    setStage('idle');
    addBotSequence([
      { text: 'Fresh slate. New suspicious coincidence, please.' },
      { text: 'I am emotionally available and statistically annoying.' },
    ]);
  }

  function startScan(optionalText = '') {
    setScan({ sign: optionalText, meaning: '', action: '', scores: {} });
    setFilterIndex(0);

    if (optionalText) {
      addMessage('user', optionalText);
      addBotSequence([
        { text: getSoftRead(optionalText) },
        { text: 'What is your brain saying this means? Example: “I should text them”, “it is fate”, “this choice is meant to be”.' },
      ]);
      setStage('meaning');
      return;
    }

    addBotSequence([
      { text: 'Tell me what happened. Be dramatic if needed.' },
      { text: 'Example: “I saw him at the gym, heard our song at Woolies, and then Instagram attacked me with a soulmate quote.”' },
    ]);
    setStage('sign');
  }

  function startEmergency() {
    setStage('emergency');
    addBotSequence([
      { text: 'Emergency mode activated. What are we preventing today?' },
      { text: 'Choose the closest option. No judgment. I have also made choices powered by vibes and low blood sugar.' },
    ]);
  }

  function handleEmergencyChoice(id) {
    const item = emergencyOptions.find((option) => option.id === id);
    if (!item) return;

    addMessage('user', item.label);
    addBotSequence([
      {
        text: `${item.verdict}. ${item.line}`,
        variant: 'loud',
      },
      {
        text:
          '10-minute anti-chaos plan: put the phone on a neutral surface, drink water, write the message in Notes, send a screenshot to a safe friend, then re-check when your nervous system is not hosting karaoke.',
      },
      {
        text:
          'Kind truth: the urge is real. The urgency may be fake. We do not need to obey every feeling while it is yelling.',
      },
    ]);
    setStage('result');
  }

  function askFilter(index) {
    const filter = filters[index];
    addBotSequence([
      {
        text: `${filter.emoji} ${filter.title} — ${filter.technical}`,
        variant: 'title',
      },
      { text: filter.quickIntro },
      { text: filter.question },
    ]);
  }

  function handleActionChoice(action) {
    addMessage('user', action);
    setScan((current) => ({ ...current, action }));
    setStage('filter');
    setFilterIndex(0);
    addBotSequence([
      { text: 'Great. I am now putting on my tiny detective hat.' },
      { text: 'Answer fast. This is not a court case. It is a vibe audit.' },
    ]);
    setTimeout(() => askFilter(0), 0);
  }

  function handleFilterChoice(value) {
    const currentFilter = filters[filterIndex];
    const choice = currentFilter.choices.find((item) => item.value === value);
    const nextScores = { ...scan.scores, [currentFilter.id]: value };

    addMessage('user', choice.label);
    addBotSequence([{ text: choice.reply }]);

    setScan((current) => ({ ...current, scores: nextScores }));

    if (filterIndex < filters.length - 1) {
      const nextIndex = filterIndex + 1;
      setFilterIndex(nextIndex);
      setTimeout(() => askFilter(nextIndex), 0);
      return;
    }

    const total = Object.values(nextScores).reduce((sum, score) => sum + score, 0);
    const result = getResult(total, scan.action);
    setStage('result');

    addBotSequence([
      {
        text: `Scan complete. Score: ${total}/8.`,
        variant: 'title',
      },
      {
        text: result.label,
        result,
        total,
        scan: { ...scan, scores: nextScores },
      },
    ]);
  }

  function handleQuickReply(value) {
    if (stage === 'idle') {
      if (value === 'scan') {
        addMessage('user', 'Scan a sign');
        startScan();
        return;
      }
      if (value === 'emergency') {
        addMessage('user', 'Emergency: stop me');
        startEmergency();
        return;
      }
      if (value === 'demo') {
        addMessage('user', 'Use an example');
        setStage('demo');
        addBotSequence([{ text: 'Choose a demo spiral. For educational purposes only. Obviously.' }]);
        return;
      }
    }

    if (stage === 'demo') {
      startScan(value);
      return;
    }

    if (stage === 'emergency') {
      handleEmergencyChoice(value);
      return;
    }

    if (stage === 'action') {
      handleActionChoice(value);
      return;
    }

    if (stage === 'filter') {
      handleFilterChoice(value);
      return;
    }

    if (stage === 'result') {
      if (value === 'restart') {
        addMessage('user', 'Scan another sign');
        resetChat();
        return;
      }
      if (value === 'emergency') {
        addMessage('user', 'Emergency: stop me');
        startEmergency();
      }
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const value = input.trim();
    if (!value) return;
    setInput('');

    if (stage === 'idle') {
      startScan(value);
      return;
    }

    if (stage === 'sign') {
      addMessage('user', value);
      setScan((current) => ({ ...current, sign: value }));
      addBotSequence([
        { text: getSoftRead(value) },
        { text: 'What is your brain saying this means? Example: “I should text them”, “it is fate”, “this choice is meant to be”.' },
      ]);
      setStage('meaning');
      return;
    }

    if (stage === 'meaning') {
      addMessage('user', value);
      setScan((current) => ({ ...current, meaning: value }));
      addBotSequence([
        { text: 'Okay. So the event is one thing, and the meaning your brain added is another thing. Very important. Very annoying. Very human.' },
        { text: 'What action is this sign trying to talk you into?' },
      ]);
      setStage('action');
      return;
    }

    if (stage === 'action') {
      handleActionChoice(value);
      return;
    }

    if (stage === 'filter') {
      addMessage('user', value);
      addBotSequence([
        { text: 'Use the quick buttons for this part so I can score it properly. I promise they are less emotionally chaotic than free typing.' },
      ]);
      return;
    }

    if (stage === 'emergency') {
      addMessage('user', value);
      addBotSequence([
        { text: 'I hear you. I am placing this under “emotionally expensive action.” Choose the closest quick option so I can intervene properly.' },
      ]);
      return;
    }

    if (stage === 'result') {
      startScan(value);
    }
  }

  return (
    <main className="phone-shell">
      <section className="phone-frame" aria-label="Pattern or Coincidence chat tool">
        <header className="chat-header">
          <div className="header-left">
            <span className="chevron">‹</span>
            <div className="avatar" aria-hidden="true">🪩</div>
            <div>
              <p className="contact-name">Pattern or Coincidence?</p>
              <p className="contact-status">usually replies with emotional damage control</p>
            </div>
          </div>
          <button className="reset-button" onClick={resetChat}>Reset</button>
        </header>

        <div className="message-list" ref={listRef}>
          <div className="date-pill">Today 8:31 PM</div>
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </div>

        {quickReplies.length > 0 && (
          <div className="quick-replies" aria-label="Quick replies">
            {quickReplies.map((reply) => (
              <button
                className="quick-chip"
                key={`${reply.label}-${reply.value}`}
                onClick={() => handleQuickReply(reply.value)}
              >
                <span>{reply.label}</span>
                {reply.sublabel && <small>{reply.sublabel}</small>}
              </button>
            ))}
          </div>
        )}

        <form className="compose-bar" onSubmit={handleSubmit}>
          <button type="button" className="compose-plus" aria-label="Add">+</button>
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={getPlaceholder(stage)}
            aria-label="Message Pattern or Coincidence"
          />
          <button type="submit" className="send-button" aria-label="Send message">↑</button>
        </form>
      </section>
    </main>
  );
}

function MessageBubble({ message }) {
  if (message.result) {
    return (
      <div className="bubble-row bot-row">
        <div className={`result-bubble ${message.result.tone}`}>
          <p className="result-badge">{message.result.badge}</p>
          <h1>{message.result.label}</h1>
          <p className="score-line">Coincidence risk: {message.total}/8</p>

          <div className="result-section">
            <h2>What this probably means</h2>
            <p>{message.result.summary}</p>
          </div>

          <div className="result-section">
            <h2>What it does not automatically mean</h2>
            <p>
              It does not automatically mean fate is involved, that you need to act immediately, or that Instagram has become a licensed spiritual adviser.
            </p>
          </div>

          <div className="result-section action-section">
            <h2>Recommended action</h2>
            <p>{message.result.action}</p>
          </div>

          <p className="friend-line">“{message.result.friendLine}”</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bubble-row ${message.sender === 'user' ? 'user-row' : 'bot-row'}`}>
      <div className={`bubble ${message.sender === 'user' ? 'user-bubble' : 'bot-bubble'} ${message.variant || ''}`}>
        {message.text}
      </div>
    </div>
  );
}

function getPlaceholder(stage) {
  if (stage === 'idle') return 'Ask me: “is this a sign?”';
  if (stage === 'sign') return 'Type the suspicious coincidence...';
  if (stage === 'meaning') return 'What do you think it means?';
  if (stage === 'action') return 'What is it trying to make you do?';
  if (stage === 'filter') return 'Use the quick replies to score this bit';
  if (stage === 'emergency') return 'Tell me what you are about to do...';
  if (stage === 'result') return 'Send another sign to scan...';
  return 'Message';
}

export default App;
