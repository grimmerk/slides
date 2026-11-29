// The speaker's answers to the second-half panel questions of the Fukuoka Claude Meetup
// (2026-11-29, 17:40–17:55, theme 「Claude に任せても壊れない仕組み」). The questions are the
// organizer's list, collected from what attendees wrote when registering; they are put to all
// three speakers, top to bottom, about three or four in fifteen minutes.
// Each text is [English, Japanese]. The page shows them in the deck's current language; the
// speaker notes use the English, as a script to speak from.

export type Pair = [string, string];

export type PanelItem = {
  lead: Pair;
  body?: Pair;
  sub?: Pair[];
};

export type PanelGroup = { title?: Pair; items: PanelItem[] };

export type PanelQ = {
  question: Pair;
  /** A short label for the contents page. */
  topic: Pair;
  short: Pair;
  groups: PanelGroup[];
  foot?: Pair;
};

export const PANELS: PanelQ[] = [
  {
    question: [
      'When Claude reports "done", how do you confirm it is really done? How do you run tests and reviews?',
      'Claude が「終わりました」と報告したとき、本当に終わっているかをどう確かめていますか。テストやレビューはどう回していますか。',
    ],
    topic: ['Checking that "done" is done', '「終わりました」の確かめ方'],
    short: ['I don’t trust "done". I check it against a list, with evidence.', '「終わりました」を鵜呑みにしない。チェックリストと証拠で確かめる。'],
    groups: [
      {
        items: [
          {
            lead: ['A checklist from the user’s side.', 'ユーザー視点のチェックリスト'],
            body: [
              'Before the work, list the user flows and scenarios that must work. Claude can draft it; a person checks it.',
              '作業の前に、必ず動かなければならないユーザーの操作の流れやシナリオを書き出す。下書きは Claude に任せてよいが、確認は人がする。',
            ],
          },
          {
            lead: ['Evidence, not a report.', '報告ではなく証拠'],
            body: ['Claude really runs each check and shows proof:', 'Claude に一つずつ実際に試してもらい、証拠を見せてもらう。'],
            sub: [
              ['a user interface: screenshots or a recording', '画面：スクリーンショットや録画'],
              ['a backend API: the requests and responses, or the logs', 'バックエンドの API：リクエストとレスポンス、またはログ'],
              ['an algorithm or data work: the output data, compared with the expected results', 'アルゴリズムやデータ処理：出力データと期待値の比較'],
            ],
          },
          {
            lead: ['Check where the parts meet.', 'つなぎ目で確かめる'],
            body: [
              'Work is often split, like UI (a) plus backend (b) to make the feature (c). Each part has its own tests; the main check is on (c), the end result.',
              '作業は画面（a）＋バックエンド（サーバー側、b）＝機能（c）のように分かれることが多い。それぞれにテストはあるが、主に確かめるのは最終結果の（c）。',
            ],
          },
          {
            lead: ['Coverage follows risk and time.', 'どこまで確かめるかは、リスクと時間次第'],
            body: [
              'Claude can help rank the risks. Its confidence is a hint for where to look, not a result.',
              'リスクの順位づけは Claude にも手伝ってもらう。Claude の「自信あり」は、確かめる場所のヒントであって、結論ではない。',
            ],
          },
          {
            lead: ['A second checker.', '別の確認役'],
            body: [
              'The one that built it knows what it meant, so it reads what it meant, not what it wrote. Use a separate session or another agent for the final check. Asking it to step back first helps, but does not replace a fresh reader.',
              '作った本人は自分の意図を知っているので、書いたものではなく、意図を読んでしまう。最終確認は別のセッションや別のエージェントに。作った本人に先に一歩引いて見直してもらうのも役に立つが、第三者の目の代わりにはならない。',
            ],
          },
          {
            lead: ['A test that can fail.', 'ちゃんと失敗できるテスト'],
            body: [
              'For a test that guards something important, remove the fix once and see the test fail. A test that cannot fail proves nothing.',
              '重要なところを守るテストは、一度わざと修正を外し、テストがちゃんと失敗するか確かめる。失敗しようがないテストは、何も証明しない。',
            ],
          },
        ],
      },
    ],
  },
  {
    question: [
      'How do you review and manage the memory and CLAUDE.md that Claude rewrites on its own? What goes into CLAUDE.md, memory, and Skills?',
      'Claude が自分で書き換えるメモリや CLAUDE.md を、どうレビューして管理していますか。CLAUDE.md・メモリ・Skills に、何をどう書き分けていますか。',
    ],
    topic: ['Reviewing memory and CLAUDE.md; what goes where', 'メモリと CLAUDE.md のレビュー、書き分け'],
    short: [
      'I manage Claude, and Claude manages its own files, like a team lead and a team member.',
      '私が Claude を管理し、Claude が自分のファイルを管理する。チームリーダーとメンバーのように。',
    ],
    groups: [
      {
        items: [
          {
            lead: ['Review through the history.', '履歴でレビュー'],
            body: [
              'memsaga keeps every change in one repository, so Claude and I can both look back.',
              'memsaga がすべての変更を1つのリポジトリに残すので、Claude も私も振り返れる。',
            ],
          },
          {
            lead: ['I ask, Claude does.', '頼むのは私、やるのは Claude'],
            body: ['I rarely edit these files myself; I ask Claude Code to review or tidy them.', 'これらのファイルを自分で編集することは、ほとんどない。レビューや整理は Claude Code に頼む。'],
          },
          {
            lead: ['Sample by risk.', 'リスクに応じて抜き取り確認'],
            body: [
              'Claude works fast and the files keep growing, so no one can check every line. I check a sample, more where the risk is higher. Micro-management hurts people but is fine for an agent; the limit is your own time.',
              'Claude は速く、ファイルは増え続けるので、全部の行を確認するのは誰にも無理。リスクの高いところほど多めに抜き取って確認する。人へのマイクロマネジメントは逆効果だが、エージェントなら問題ない。制約になるのは、自分の時間だけ。',
            ],
          },
          {
            lead: ['Who may change what.', '誰が何を変えてよいか'],
            body: [
              'Memory and skills: Claude edits and tells me. CLAUDE.md waits for my OK: a wrong line there is easy to undo, but it loads in every session and nobody notices it.',
              'メモリとスキルは Claude が編集して報告。CLAUDE.md は私の OK を待つ。CLAUDE.md の1行の間違いは簡単に戻せるが、すべてのセッションで読まれ、しかも誰も気づかないから。',
            ],
          },
          {
            lead: ['What goes where (my rule of thumb).', '何をどこに（私の目安）'],
            sub: [
              ['CLAUDE.md: rules for every session. Keep it short; it is read every time.', 'CLAUDE.md：すべてのセッションで守るルール。毎回読まれるので短く。'],
              ['Skills: steps for one kind of task, loaded only when needed.', 'スキル：特定の作業の手順。必要なときだけ読み込まれる。'],
              ['Memory: facts about one project, and things that change or expire.', 'メモリ：特定のプロジェクトについての事実や、変わるもの・期限のあるもの。'],
              ['A rule a script can check: a hook (an automatic check), not more text.', 'スクリプトで確認できるルール：文章を増やさず、フック（自動チェック）に。'],
            ],
          },
        ],
      },
    ],
  },
  {
    question: [
      'In work that runs for days, how do you deal with lost context and usage limits?',
      '何日も続く長い作業で、途中の経過が抜け落ちることと、使用量の上限に、どう対処していますか。',
    ],
    topic: ['Long work: lost context, usage limits', '長い作業：経過の抜け落ち、使用量の上限'],
    short: ['Notes in files, like a person who writes things down.', 'ファイルにメモを残す。人がメモを取るのと同じ。'],
    groups: [
      {
        items: [
          {
            lead: ['Note files carry the work.', '作業はメモファイルが引き継ぐ'],
            body: [
              'Important points go in. What Claude can learn again by reading the code can stay out. What the code cannot show (what was tried and dropped, and why) is exactly what the notes are for. Decide the rest together with Claude.',
              '大事な点は書く。コードを読めばわかることは書かなくてよい。コードからはわからないこと（試してやめたこと、その理由）こそ、メモに書く。それ以外は Claude と一緒に決める。',
            ],
          },
          {
            lead: ['Before and after a compact.', '会話の圧縮（/compact）の前と後'],
            body: [
              'In one long session, ask Claude to update its notes before the context fills up, once or regularly. After the compact, ask it to catch up from the notes.',
              '1つのセッションを長く使うなら、コンテキストウィンドウ（Claude が一度に扱える量）がいっぱいになる前に、一度、または定期的に、メモを更新してもらう。圧縮のあとは、メモを読んで状況を把握し直してもらう。',
            ],
          },
          {
            lead: ['A good note', 'よいメモ'],
            body: ['says what is done, what is next, and which files to read first.', '終わったこと、次にやること、最初に読むべきファイルが書いてある。'],
          },
          {
            lead: ['Help it where it is weak.', '弱いところは手伝う'],
            body: [
              'AI ability is jagged: very strong in some places, weak in others. It is also not fully predictable: even on work it does well, once in a while it does something odd. People do that too. So: trust, but verify.',
              'AI の能力はでこぼこで、とても強いところと弱いところがある。また、完全に予測できるものでもない。得意な作業でも、まれにおかしなことをする。人も同じ。だから、信頼しつつ検証する。',
            ],
          },
        ],
      },
    ],
    foot: ['The plan’s usage limits (per 5 hours, per week) are a different question, not covered here.', 'プランの使用量の上限（5時間ごと・週ごと）は別の問題なので、ここでは扱わない。'],
  },
  {
    question: [
      'How much do you lock down in the harness (the system around Claude), and how much do you leave to Claude’s judgment? How far do you run autonomous loops?',
      'どこまでをハーネス（Claude を動かす周りの仕組み）で固め、どこからを Claude の判断に任せていますか。自律的に回し続ける運用はどこまでやっていますか。',
    ],
    topic: ['Harness or judgment; autonomous loops', 'ハーネスと Claude の判断、自律ループ'],
    short: ['It depends on the task’s difficulty, the risk, and your own style.', '作業の難しさ、リスク、そして自分のスタイル次第。'],
    groups: [
      {
        items: [
          {
            lead: ['Ask for confidence.', '自信の度合いを聞く'],
            body: [
              'Claude often rates difficulty well, but not always, so I ask for a confidence level too. Honest is not the same as accurate: I use its confidence to decide where to look, not as the answer.',
              'Claude は難しさをうまく見積もることが多いが、いつもではない。だから自信の度合いも聞く。ただし、正直であることと正確であることは別。自信の度合いは、どこを確かめるかを決める材料にして、答えそのものとは考えない。',
            ],
          },
          {
            lead: ['Step back regularly.', '定期的に一歩引く'],
            body: ['Like people, a model can miss the big picture.', '人と同じく、モデルも全体像を見落とすことがある。'],
          },
          {
            lead: ['Four kinds of knowing.', '4種類の「知っている・知らない」'],
            body: [
              'Known knowns, known unknowns, unknown knowns, unknown unknowns: keep them in mind, for people and for agents.',
              '知っていると自覚していること、知らないと自覚していること、知っているのに自覚していないこと、知らないことすら知らないこと。人にもエージェントにも当てはまるので、この4つを意識しておく。',
            ],
          },
          {
            lead: ['Where my time goes.', '私の時間の使い方'],
            body: [
              'I write almost no code, and read maybe 1–5% of the code Claude writes. I review its test evidence (acceptance tests, end-to-end results), and spend much more time on design and architecture.',
              'コードはほぼ書かず、Claude が書いたコードを読むのは1〜5%程度。主に見るのはテストの結果（受け入れテスト：求めた動きになっているかの確認／E2E テスト：実際の使い方どおりに最初から最後まで通す確認）。それよりずっと多くの時間を、設計やアーキテクチャに使う。',
            ],
          },
          {
            lead: ['Checks over text.', '文章よりチェック'],
            body: [
              'If a script can check a rule, I make it a hook. Rules written as text drift; checks don’t.',
              'スクリプトで確認できるルールはフックにする。文章のルールはだんだん守られなくなるが、自動チェックは変わらず効く。',
            ],
          },
          {
            lead: ['Before handing a task over.', '任せる前に聞くこと'],
            body: [
              'A question I find useful: what would tell it that it got the answer wrong? If nothing would, expect to stay in the loop, however capable the model is.',
              '役に立つ問い：Claude が間違えたとき、それに自分で気づける手がかり（テストなど）はあるか。なければ、モデルがどれだけ優秀でも、人が関わり続けることになる。',
            ],
          },
        ],
      },
    ],
  },
  {
    question: [
      'Where do you put human approval? For work where a failure would do a lot of damage, how detailed a plan do you ask for, and what tells you it is safe to go ahead?',
      '人の承認はどこに置いていますか。失敗したときの影響が大きい作業では、計画をどこまで細かく立てさせ、何を基準に実行してよいと判断していますか。',
    ],
    topic: ['Where people approve', '人の承認をどこに置くか'],
    short: ['It is a management question, like managing quality, people or a company.', 'これはマネジメントの問題。品質や人、会社を管理するのと似ている。'],
    groups: [
      {
        items: [
          {
            lead: ['No single answer.', '唯一の正解はない'],
            body: [
              'A startup can take more risk. Medical software or self-driving cars need very low risk.',
              'スタートアップは多めにリスクを取れる。医療ソフトや自動運転車は、リスクをとても低く抑える必要がある。',
            ],
          },
          {
            lead: ['Trust, but verify.', '信頼しつつ、検証する'],
            body: ['In software, verifying can mean checking a sample; people double-check the key points.', 'ソフトウェアでは、検証は抜き取りでもよい。要所は人がダブルチェックする。'],
          },
          {
            lead: ['How detailed a plan?', '計画をどこまで細かく？'],
            body: [
              'Look at three things: impact, effort, and how unsure I am. Take the highest of the three, never the average. The heavier the decision, the more detailed the plan and the review.',
              '影響の大きさ、作業量、不確かさの3つを見る。平均ではなく、いちばん重いものに合わせる。重い判断ほど、計画もレビューも細かくする。',
            ],
          },
          {
            lead: ['People approve the risky parts.', 'リスクの高い部分は人が承認'],
            body: ['For security and data-access work, a person gives the final approval.', 'セキュリティやデータアクセスに関わる作業は、最後に人が承認する。'],
          },
          {
            lead: ['One-way or two-way door?', '一方通行か、引き返せるか（one-way / two-way door）'],
            body: [
              'Amazon’s way to ask whether a decision can be undone. Ask two questions: can I undo it cheaply? And if it is wrong, what would tell me, and how soon? A cheap undo that nobody would notice is a one-way door in disguise.',
              '判断を取り消せるかどうかで分ける、Amazon の考え方。聞くことは2つ：簡単に取り消せるか。間違っていたら、何が、どれくらい早く教えてくれるか。取り消しは簡単でも、間違いに誰も気づかないなら、実質は一方通行のドア。',
            ],
          },
          {
            lead: ['Responsibility.', '責任'],
            body: [
              'An agent cannot take responsibility. The higher the risk, the more a person must own the decision.',
              'エージェントは責任を取れない。リスクが高いほど、人が判断の責任を持つ必要がある。',
            ],
          },
        ],
      },
    ],
  },
  {
    question: [
      'When you run subagents or several sessions in parallel, how do you split the work and keep track of it?',
      'サブエージェントや複数のセッションを並行して動かすとき、作業をどう分け、どう管理していますか。',
    ],
    topic: ['Subagents and parallel sessions', 'サブエージェントと並行セッション'],
    short: [
      'Inside one task, Claude runs its own subagents. Across tasks, sessions share notes.',
      '1つの作業の中では、Claude が自分でサブエージェントを使う。作業をまたぐときは、セッション同士がメモを共有する。',
    ],
    groups: [
      {
        items: [
          {
            lead: ['Subagents.', 'サブエージェント'],
            body: [
              'A subagent often misses things because it has less context, so ask the main agent to pass on what the subagent needs.',
              'サブエージェント（Claude が作業の一部を任せる、別の Claude）は、渡される情報が少ないので見落としやすい。必要な情報を渡すよう、メインのエージェントに頼む。',
            ],
          },
          {
            lead: ['Several sessions.', '複数のセッション'],
            body: [
              'My task boards are Markdown files in Claude Code’s memory folder, so any session can read and update them. Sometimes one session sends a message to another.',
              'タスクボードは、Claude Code のメモリフォルダに置いたテキストファイル（Markdown）。どのセッションも読んで更新できる。あるセッションから別のセッションにメッセージを送ることもある。',
            ],
          },
          {
            lead: ['History.', '履歴'],
            body: [
              'memsaga records every change to those files with the session that made it, so I can see what another session just changed.',
              'memsaga がそれらのファイルの変更を、変更したセッション名つきで記録する。別のセッションがさっき何を変えたかがわかる。',
            ],
          },
        ],
      },
    ],
  },
  {
    question: [
      'How do you balance ease of development with security? How do you guard against prompt injection, and how do you set up sandboxing?',
      '開発のしやすさとセキュリティを、どう両立していますか。プロンプトインジェクションへの備えや、サンドボックスの設定はどうしていますか。',
    ],
    topic: ['Security, prompt injection, sandboxes', 'セキュリティ、プロンプトインジェクション、サンドボックス'],
    short: ['No single layer is enough. Limit the damage, notice fast, recover fast.', '1つの対策では足りない。被害を小さく、早く気づき、早く元に戻す。'],
    groups: [
      {
        title: ['When you use Claude Code on your own machine', '自分のパソコンで Claude Code を使うとき'],
        items: [
          {
            lead: ['Limit the blast radius.', '被害の範囲を小さく'],
            body: [
              'Give the agent only the access it needs: the folders, accounts and keys for this task (least privilege). For risky work, use a sandbox, a container or a separate machine.',
              'エージェントには、その作業に必要なフォルダ・アカウント・API キーだけを渡す（最小権限の原則）。リスクの高い作業は、外に影響しない隔離環境（サンドボックスやコンテナ）か、別のマシンで。',
            ],
          },
          {
            lead: ['Notice fast.', '早く気づく'],
            body: ['Keep logs and history: Git for code, memsaga for Claude’s own files.', 'ログと履歴を残す。コードは Git、Claude 自身のファイルは memsaga。'],
          },
          {
            lead: ['Recover fast.', '早く元に戻す'],
            body: ['Backups, Git, and memsaga restore.', 'バックアップ、Git、memsaga の復元（restore）。'],
          },
          {
            lead: ['Honest limits.', '限界も正直に'],
            body: [
              'I mostly run locally. A few hooks block known dangerous commands, but they cannot catch everything: a command copied from a web page could still do harm. A permission classifier also checks risky steps, but it is not a guarantee.',
              'ほとんど自分のパソコン上で直接動かしている。いくつかのフックで既知の危険なコマンドを止めているが、すべては防げない。Web ページからコピーしたコマンドが害を与えることもありうる。auto モードの分類器（操作の危険度を別のモデルが判定する仕組み）も危険な操作を確認するが、万全ではない。',
            ],
          },
        ],
      },
      {
        title: ['When you build a product with an LLM inside', 'LLM（Claude などの大規模言語モデル）を組み込んだプロダクトを作るとき'],
        items: [
          {
            lead: ['Prompt injection is like SQL injection.', 'プロンプトインジェクションは SQL インジェクションに似ている'],
            body: ['Any text a user or a web page gives the model is untrusted.', 'プロンプトインジェクションは、AI が読む文章に命令をこっそり紛れ込ませる攻撃。SQL インジェクション（入力欄に命令を紛れ込ませる、昔からある攻撃）と同じく、ユーザーや Web ページからモデルに入るテキストは、すべて信頼できないものとして扱う。'],
          },
          {
            lead: ['The model is not the gate.', 'モデルを門番にしない'],
            body: [
              'Check access outside the model: every action is checked against the user’s own permissions, the same as without AI. Sensitive APIs and databases are never reachable just because the model asked.',
              'アクセスの確認はモデルの外で行う。すべての操作を、そのユーザー自身の権限で確認する（AI がない場合と同じ）。モデルが頼んだというだけで、機密性の高い API やデータベースにアクセスできてはいけない。',
            ],
          },
          {
            lead: ['Least access for tools; people approve big actions.', 'ツールの権限は最小限、重要な操作は人が承認'],
            body: [
              'Give the model’s tools the least access they need, and ask a person before high-impact actions.',
              'モデルが使うツールには最小限の権限だけを与え、影響の大きい操作の前には人に確認する。',
            ],
          },
        ],
      },
    ],
  },
  {
    question: [
      'How do you keep token usage and cost down? Do you use different models for different tasks?',
      'トークンの消費とコストを、どう抑えていますか。作業によってモデルを使い分けていますか。',
    ],
    topic: ['Tokens and cost', 'トークンとコスト'],
    short: [
      'Yes: different models and effort levels for different tasks. Two more habits:',
      'はい。作業によって、モデルや思考の深さ（effort レベル）を使い分ける。ほかに心がけていることが2つ：',
    ],
    groups: [
      {
        items: [
          {
            lead: ['Use the prompt cache.', 'プロンプトキャッシュを活かす'],
            body: [
              'Reading context from the cache costs about a tenth of normal input, or less. On a Claude subscription, Claude Code keeps the main conversation’s cache for an hour; subagents get five minutes. So don’t restart sessions for no reason.',
              'キャッシュ（直前に送った内容を一時的に覚えておく仕組み）から読むコンテキストは、通常の入力の約10分の1、またはそれ以下の料金。Claude のサブスクリプションでは、Claude Code のメインの会話のキャッシュは1時間、サブエージェントのキャッシュは5分保持される。だから、むやみにセッションを作り直さない。',
            ],
          },
          {
            lead: ['Load only what is needed.', '必要なものだけ読み込む'],
            body: [
              'Keep what loads every time short, and point to the details: CLAUDE.md links to longer documents, MEMORY.md is only an index, and a skill keeps extra material in separate files. Now and then, have Claude write a short summary or a table of contents of long material. The details are read only when a task needs them. The idea is called progressive disclosure.',
              '毎回読み込まれるものは短くして、詳細の場所を示す。CLAUDE.md からは長い資料にリンクし、MEMORY.md は目次だけにし、スキルの補足は別ファイルに分ける。長い資料は、ときどき Claude に短い要約や目次を作ってもらう。詳細は、作業で必要になったときだけ読まれる。「段階的開示」（progressive disclosure）と呼ばれる考え方。',
            ],
          },
        ],
      },
    ],
    foot: [
      'Cache times: Claude Code docs, “Prompt caching” (28 Nov 2026). With an API key, usage credits beyond the plan, or a cloud provider, the main conversation and subagents both get five minutes.',
      'キャッシュ時間の出典：Claude Code ドキュメント「Claude Code がプロンプトキャッシュを使用する方法」（2026年11月28日時点）。API キー、使用クレジット（プランの上限を超えた分）、クラウドプロバイダー経由では、メインの会話もサブエージェントも5分。',
    ],
  },
  {
    question: [
      'How do you distribute Skills and settings across a team or several machines, and keep them in sync and up to date?',
      'チームや複数のマシンで、Skills や設定をどう配り、最新にそろえていますか。',
    ],
    topic: ['Sharing skills and settings', 'スキルと設定の配布'],
    short: ['For my own computers, memsaga. For a team, the repository and plugins.', '自分のパソコン同士は memsaga。チームなら、リポジトリとプラグイン。'],
    groups: [
      {
        items: [
          {
            lead: ['My computers.', '自分のパソコン'],
            body: [
              'One private GitHub repository. On another Mac: copy it once, run one restore command, and CLAUDE.md, skills and memory are back. An edit on GitHub, even from a phone, comes back to the file Claude Code reads.',
              '非公開の GitHub リポジトリ1つにまとめている。別の Mac では、リポジトリをコピー（clone）して復元コマンドを1回実行するだけで、CLAUDE.md・スキル・メモリが戻る。GitHub での編集（スマホからでも）も、Claude Code が読むファイルに反映される。',
            ],
          },
          {
            lead: ['My two accounts.', '自分の2つのアカウント'],
            body: [
              'Two Claude Code accounts on one Mac share one CLAUDE.md, skills and memory (my Mac app CodeV links them). memsaga records both and labels each change with its account.',
              '1台の Mac で2つの Claude Code アカウントが、同じ CLAUDE.md・スキル・メモリを使う（自作の Mac アプリ CodeV でつないでいる）。memsaga は両方を記録し、変更ごとにアカウント名を付ける。',
            ],
          },
          {
            lead: ['A project team.', 'プロジェクトのチーム'],
            body: [
              'CLAUDE.md (or AGENTS.md) and skills in the project’s repository: everyone’s Claude Code reads them.',
              'プロジェクトのリポジトリに CLAUDE.md（または AGENTS.md）とスキルを置けば、全員の Claude Code が読む。',
            ],
          },
          {
            lead: ['Across many repositories: plugins.', '複数のリポジトリにまたがるなら：プラグイン'],
            body: [
              'A Claude Code plugin bundles skills, and also subagents, hooks and MCP servers (connections to other tools). Publish it from a Git repository as a marketplace; teammates install it. A project can list the marketplace in its shared settings, so it is registered for each teammate (each still installs the plugin).',
              'Claude Code のプラグインは、スキルに加えて、サブエージェント、フック、MCP サーバー（ほかのツールとの接続）もまとめたもの。Git リポジトリからマーケットプレイス（プラグインの配布元・一覧）として公開し、メンバーがインストールする。プロジェクトの共有設定にマーケットプレイスを書いておけば、メンバーの環境にも登録される（インストールは各自）。',
            ],
          },
          {
            lead: ['Team and Enterprise plans.', 'Team・Enterprise プラン'],
            body: [
              'An owner can install a plugin for everyone, or make it required; members can publish a skill to the organisation.',
              'オーナーはプラグインを全員にインストールしたり、必須にしたりできる。メンバーはスキルを組織内で共有できる。',
            ],
          },
          {
            lead: ['Keeping them up to date.', '最新に保つには'],
            body: [
              'A skill built for today’s model goes stale quietly as models improve. So when I make one, I also decide when to look at it again.',
              '今のモデルに合わせて作ったスキルは、モデルが進化すると、気づかないうちに古くなる。だから作るときに、いつ見直すかも決めておく。',
            ],
          },
        ],
      },
    ],
  },
];

const CIRCLED = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];
export const circled = (i: number) => CIRCLED[i] ?? `${i + 1}.`;

/** The English answer as a script: the short answer first, then each point. */
export function panelNote(p: PanelQ, n: number): string {
  const lines = [`Panel Q${n}. Short answer: ${p.short[0]}`, 'Then pick one or two:'];
  let i = 0;
  for (const g of p.groups) {
    if (g.title) lines.push(`[${g.title[0]}]`);
    for (const it of g.items) {
      lines.push(`${circled(i)} ${it.lead[0]} ${it.body ? it.body[0] : ''}`.replace(/\s+/g, ' ').trim());
      // One line per sub-point, with a middle dot (a leading "-" or "*" would become a Markdown list).
      for (const x of it.sub ?? []) lines.push(`   · ${x[0]}`);
      i++;
    }
  }
  if (p.foot) lines.push(`(${p.foot[0]})`);
  return lines.join('\n');
}
