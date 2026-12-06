// ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
//  INTERVIEW EXPERIENCES  (shown at /interview-experiences)
//
//  Add every interview experience here, then redeploy. One object per interview, newest anywhere (the site sorts
//  by `date`). Nothing else needs to change: the list page, the experience page, the Pro lock, the sitemap and the
//  link previews all read from this file.
//
//  What is free and what is Pro (this is automatic):
//    free  -> company, role, outcome, difficulty, level, timeline, a short cut of `summary`, and for every round its
//             type / mode / duration / number of questions / topics
//    Pro   -> the full `summary`, each round's `summary`, every question's `text`, and `tips`
//
//  Only `slug`, `role`, `company` and `rounds` are required. Everything else is optional.
//
//  TEMPLATE (copy it, paste it into the list below, fill it in):
//
//  {
//    slug: 'ai-engineer-acme-3-rounds',        // unique, lowercase letters, numbers and dashes. It is the page address.
//    published: true,                          // false = keep it in this file but do not show it yet
//    title: 'AI Engineer interview',           // optional (default: "<role> interview")
//    role: 'AI Engineer',
//    company: { name: 'Acme Corp', type: 'Product company', location: 'Bengaluru' }, // or just the name: 'Acme Corp'
//    candidate: { name: 'Rahul', background: '2 years of experience' },              // or just a name; optional
//    level: 'Full-time',                       // 'Full-time' | 'Internship'
//    date: '2026-11',                          // 'YYYY-MM' (or 'YYYY-MM-DD')
//    outcome: 'Selected',                      // 'Selected' | 'Rejected' | 'Waitlisted' | 'Awaiting Result'
//    difficulty: 'HARD',                       // 'EASY' | 'MEDIUM' | 'HARD'. Optional: the hardest question is used
//    totalDuration: '3 weeks',                 // optional
//    summary: 'How the whole interview went, in a few sentences.',
//    tags: ['RAG', 'Python'],                  // optional
//    verified: false,                          // optional
//    rounds: [
//      {
//        title: 'Online assessment',
//        type: 'Screening',                    // Screening | Technical | System design | Coding | HR | Managerial | Other
//        mode: 'Online',                       // Online | Video call | On-site | Phone call
//        duration: '90 min',
//        summary: 'How this round went.',      // Pro only
//        questions: [
//          { text: 'Explain how RAG works.', topic: 'RAG', difficulty: 'EASY' },
//          { text: 'Design an LLM evaluation pipeline.', topic: 'System design', difficulty: 'HARD',
//            solution: { label: 'See how to answer', url: '/problems/hr' } },   // optional link
//          'A question can also be just a string (difficulty becomes MEDIUM)',
//        ],
//      },
//    ],
//    tips: ['What the candidate would do differently.', 'Another takeaway.'],        // optional, Pro only
//  },
//
//  Round ids (r1, r2, …) and question ids are made automatically. A bad entry (no slug, no rounds, no question text,
//  a repeated slug) is skipped and a warning is printed in the terminal, so it cannot break the site.
// ─────────────────────────────────────────────────────────────────────────────────────────────────────────────

export const experiences = [
  {
    slug: 'genai-engineer-fintech-4-rounds',
    verified: false,
    title: 'GenAI Engineer interview',
    candidate: {
      name: 'Malik',
      background: '1.5 years of experience'
    },
    company: {
      name: 'Mid-size fintech company',
      type: 'Product company',
      location: 'Bengaluru (hybrid)'
    },
    role: 'GenAI Engineer',
    level: 'Full-time',
    date: '2026-11-13',
    outcome: 'Selected',
    difficulty: 'HARD',
    totalDuration: '5 - 21 Nov, 2026',
    summary: 'Four rounds covering Python and SQL screening, a deep RAG discussion, an LLM evaluation system design round and a hiring manager chat. The RAG and evaluation rounds were the hardest.',
    tags: [
      'RAG',
      'LLM evaluation',
      'System design',
      'Python',
      'SQL'
    ],
    rounds: [
      {
        title: 'Online assessment',
        type: 'Screening',
        mode: 'Online (HackerRank style)',
        duration: '90 min',
        summary: 'Two coding questions, one SQL question and 15 ML and LLM MCQs. Cut-off was roughly two coding questions plus 70% on MCQs.',
        questions: [
          {
            text: 'Given a list of document chunks with embeddings, return the top-k most similar chunks to a query vector without using any vector library (cosine similarity in plain Python or NumPy).',
            topic: 'Python',
            difficulty: 'EASY'
          },
          {
            text: 'Merge overlapping intervals. Then extend it: merge overlapping text spans that come from the same document when building a citation list.',
            topic: 'Coding',
            difficulty: 'MEDIUM'
          },
          {
            text: 'Write a SQL query to find the top 3 users by number of LLM requests per day, along with their average latency, from a table requests(user_id, created_at, latency_ms).',
            topic: 'SQL',
            difficulty: 'MEDIUM'
          },
          {
            text: 'MCQs: what does temperature do to the softmax over logits, which metric is best for imbalanced classification, and what is the purpose of KV caching.',
            topic: 'ML basics',
            difficulty: 'EASY'
          }
        ]
      },
      {
        title: 'Technical round 1: RAG deep dive',
        type: 'Technical',
        mode: 'Video call',
        duration: '60 min',
        summary: 'Started with a walkthrough of my RAG project, then the interviewer kept pushing on failure modes: why retrieval was bad, how I knew, and what I changed.',
        questions: [
          {
            text: 'Walk me through your RAG pipeline end to end. Why did you pick that chunk size and overlap, and how did you validate the choice?',
            topic: 'RAG',
            difficulty: 'MEDIUM'
          },
          {
            text: 'Dense retrieval returns plausible but wrong chunks for queries with exact product codes. How do you fix it?',
            topic: 'RAG',
            difficulty: 'HARD'
          },
          {
            text: 'What is the difference between a bi-encoder and a cross-encoder? Where does a reranker sit and what latency does it add?',
            topic: 'RAG',
            difficulty: 'MEDIUM'
          },
          {
            text: 'How would you reduce hallucinations when the retrieved context does not contain the answer?',
            topic: 'LLMs',
            difficulty: 'MEDIUM',
            solution: {
              label: 'Reducing hallucinations',
              url: '/problems/qnvtumuzsp'
            }
          }
        ]
      },
      {
        title: 'Technical round 2: LLM evaluation system design',
        type: 'System design',
        mode: 'Video call with a shared whiteboard',
        duration: '75 min',
        summary: 'One open-ended design question with several follow-ups on metrics, cost and online monitoring.',
        questions: [
          {
            text: 'Design an evaluation pipeline for a customer-support RAG assistant. What do you measure offline, and what do you monitor in production?',
            topic: 'LLM evaluation',
            difficulty: 'HARD'
          },
          {
            text: 'How would you use an LLM as a judge, and how do you check that the judge itself is reliable (position bias, verbosity bias, agreement with humans)?',
            topic: 'LLM evaluation',
            difficulty: 'HARD'
          },
          {
            text: 'Faithfulness, answer relevance and context precision: define each and say which one you would alert on first.',
            topic: 'RAG metrics',
            difficulty: 'MEDIUM'
          },
          {
            text: 'Your eval set has 200 questions and a prompt change improves the score by 2 points. How do you decide if it is real?',
            topic: 'Statistics',
            difficulty: 'MEDIUM'
          }
        ]
      },
      {
        title: 'Hiring manager and HR',
        type: 'Managerial',
        mode: 'Video call',
        duration: '40 min',
        summary: 'Mostly project ownership and behavioural questions, then a short discussion on notice period and expectations.',
        questions: [
          {
            text: 'Tell me about a time a model or pipeline you built failed in production or in a demo. What did you do?',
            topic: 'Behavioural',
            difficulty: 'EASY'
          },
          {
            text: 'Why GenAI engineering and not classical ML? Where do you want to be in two years?',
            topic: 'HR',
            difficulty: 'EASY'
          }
        ]
      }
    ],
    tips: [
      'Know your own project to the last detail: chunk size, embedding model, top-k, latency and what you measured.',
      'Have a concrete failure story for retrieval and be ready to explain how you diagnosed it.',
      'For the design round, start with metrics and data before drawing boxes.'
    ]
  }
];