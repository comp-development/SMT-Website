<script>
  import EventGuide from '$lib/components/EventGuide.svelte'
  import FormattedTable from '$lib/components/FormattedTable.svelte'
  import Questions from '$lib/FAQ-smt-2025-online.json'

  const scheduleData = [
    ['Event', 'Time (PDT)', 'Students', 'Students', 'Students'],
    [
      "<font style='font-size: 150%'>Problem of the Day</font><br>4/7 - 4/11<br><i style='font-size: 80%'>Unique and challenging problems leading up to the tournament</i>",
      'Monday, 4/7',
      'PotD #1',
      'PotD #1',
      'PotD #1',
    ],
    [
      "<font style='font-size: 150%'>Problem of the Day</font><br>4/7 - 4/11<br><i style='font-size: 80%'>Unique and challenging problems leading up to the tournament</i>",
      'Tuesday, 4/8',
      'PotD #2',
      'PotD #2',
      'PotD #2',
    ],
    [
      "<font style='font-size: 150%'>Problem of the Day</font><br>4/7 - 4/11<br><i style='font-size: 80%'>Unique and challenging problems leading up to the tournament</i>",
      'Wednesday, 4/9',
      'PotD #3',
      'PotD #3',
      'PotD #3',
    ],
    [
      "<font style='font-size: 150%'>Problem of the Day</font><br>4/7 - 4/11<br><i style='font-size: 80%'>Unique and challenging problems leading up to the tournament</i>",
      'Thursday, 4/10',
      'PotD #4',
      'PotD #4',
      'PotD #4',
    ],
    [
      "<font style='font-size: 150%'>Problem of the Day</font><br>4/7 - 4/11<br><i style='font-size: 80%'>Unique and challenging problems leading up to the tournament</i>",
      'Friday, 4/11',
      'PotD #5',
      'PotD #5',
      'PotD #5',
    ],
    [
      "<font style='font-size: 150%'>Activities</font><br><i>4/12</i>",
      '10:00 AM',
      'Puzzle Hunt',
      'Puzzle Hunt',
      'Puzzle Hunt',
    ],
    [
      "<font style='font-size: 150%'>Activities</font><br><i>4/12</i>",
      '11:30 AM',
      'Puzzle Hunt',
      'Puzzle Hunt',
      'Puzzle Hunt',
    ],
    [
      "<font style='font-size: 150%'>Tournament Day</font><br><i>4/13</i>",
      '8:00 AM',
      'Check-In',
      'Check-In',
      'Check-In',
    ],
    [
      "<font style='font-size: 150%'>Tournament Day</font><br><i>4/13</i>",
      '9:00 AM',
      'Opening Ceremony',
      'Opening Ceremony',
      'Opening Ceremony',
    ],
    [
      "<font style='font-size: 150%'>Tournament Day</font><br><i>4/13</i>",
      '9:30 AM',
      'Power Round',
      'Power Round',
      'Power Round',
    ],
    [
      "<font style='font-size: 150%'>Tournament Day</font><br><i>4/13</i>",
      '11:10 AM',
      'Team Round',
      'Team Round',
      'Team Round',
    ],
    [
      "<font style='font-size: 150%'>Tournament Day</font><br><i>4/13</i>",
      '12:00 PM',
      'Lunch Break',
      'Lunch Break',
      'Lunch Break',
    ],
    [
      "<font style='font-size: 150%'>Tournament Day</font><br><i>4/13</i>",
      '1:00 PM',
      'Subject Test #1',
      'Subject Test #1',
      'General Test',
    ],
    [
      "<font style='font-size: 150%'>Tournament Day</font><br><i>4/13</i>",
      '2:00 PM',
      'Subject Test #2',
      'Subject Test #2',
      'General Test',
    ],
    [
      "<font style='font-size: 150%'>Tournament Day</font><br><i>4/13</i>",
      '3:00 PM',
      'Break',
      'Break',
      'Break',
    ],
    [
      "<font style='font-size: 150%'>Tournament Day</font><br><i>4/13</i>",
      '3:30 PM',
      'Guts Round',
      'Guts Round',
      'Guts Round',
    ],
    [
      "<font style='font-size: 150%'>Awards Ceremony</font><br><i>4/20</i>",
      '5:00 PM',
      'Awards',
      'Awards',
      'Awards',
    ],
  ]

  const testData = [
    ['', '', 'Summary', '# of Questions', 'Duration', '% of Team Score'],
    [
      'Power',
      'Power',
      "<i style='font-size:80%'>Team</i><br>Proof-Based",
      'TBD',
      '80 min',
      '30%',
    ],
    [
      'Team',
      'Team',
      "<i style='font-size:80%'>Team</i><br>Short Answer",
      '15',
      '50 min',
      '20%',
    ],
    [
      'Individual',
      'General',
      "<i style='font-size:80%'>Individual</i><br>Mixed topics<br><i style='font-size:80%'>Worth 60% of Subject Tests</i>",
      '25',
      '110 min',
      '30%',
    ],
    [
      'Individual',
      'Subject',
      "<i style='font-size:80%'>Individual</i><br><font style='font-size: 100%'>Algebra&nbsp|&nbspCalculus&nbsp|&nbspDiscrete&nbsp|&nbspGeometry</font><br><i style='font-size:80%'>Pick two</i>",
      '10',
      '50 min',
      '30%',
    ],
    [
      'Guts',
      'Guts',
      "<i style='font-size:80%'>Team</i><br>Live-scored",
      "32<br><i style='font-size:80%'>8 sets of 4</i>",
      '80 min',
      '20%',
    ],
  ]

  const formLink = 'https://comp.mt'
  const sections = [
    ['overview', 'Overview'],
    ['registration-timeline', 'Registration Timeline'],
    ['contest-schedule', 'Contest Schedule'],
    ['test-information', 'Test Information'],
    ['anti-cheating-measures', 'Anti-Cheating Measures'],
  ]
</script>

<EventGuide
  title="Stanford Math Tournament 2025 Online"
  year={2025}
  online
  {sections}
  questions={Questions}
>
  <section id="overview">
    <h2>Overview</h2>
    <dl>
      <div>
        <dt>Date</dt>
        <dd>April 13, 2025</dd>
      </div>
      <div>
        <dt>Location</dt>
        <dd>Online</dd>
      </div>
      <div>
        <dt>Who</dt>
        <dd>Students in high school and below, from anywhere in the world.*</dd>
      </div>
      <div>
        <dt>Team size</dt>
        <dd>6-8</dd>
      </div>
      <div>
        <dt>Cost</dt>
        <dd>$15-$25 per student** (see timeline below)</dd>
      </div>
    </dl>
    <p><i>Applications for SMT 2025 Online are now closed. </i></p>
  </section>

  <section id="registration-timeline">
    <h2>Registration Timeline</h2>
    <ol class="timeline">
      <li>
        <strong>Late February:</strong> Registration opens on
        <a href={formLink} target="_blank">COMP.MT</a>
      </li>
      <li>
        <strong>March 31, 2025 at 11:59 PM PT:</strong> Regular ($20/student) registration
        deadline.
      </li>
      <li>
        <strong>April 6, 2025 at 11:59 PM PT:</strong> Late ($25/student) registration
        deadline.
      </li>
      <li>
        <strong>April 9, 2025 at 11:59 PM PT:</strong> Very Late ($30/student) registration
        deadline and deadline for adding students to teams and filling out waivers.
        Teams are frozen on COMP (our online test-taking software).
      </li>
      <li>
        <strong>April 12, 2025:</strong> SMT Online Puzzle Hunt
      </li>
      <li>
        <strong>April 13, 2025:</strong> SMT Online
      </li>
      <li>
        <strong>April 20, 2025:</strong> SMT Online Awards
      </li>
    </ol>
  </section>

  <section id="contest-schedule">
    <h2>Contest Schedule</h2>
    <FormattedTable data={scheduleData} label="Contest Schedule" />
    <p>
      <i>
        *All times are in PDT. Schedule and activities subject to change. Note
        that there is built-in buffer time to explain instructions and assist
        with technical difficulties.
      </i>
    </p>
  </section>

  <section id="test-information">
    <h2>Test Information</h2>
    <FormattedTable data={testData} label="Test Information" />
    <p>
      The <strong>Power Round</strong> is an 80-minute exam focused on proof-writing.
      The content of the test focuses on a single subject matter that is usually
      significantly different from traditional competitive math problems.
    </p>
    <p>
      The <strong>Team Round</strong> is a 50-minute exam consisting of 15 short
      answer questions.
    </p>
    <p>
      The <strong>General Test</strong> is a 110-minute individual exam
      consisting of 25 short answer questions that is designed for students that
      have less specialized mathematical background.
      <br /><i>The General Test is worth 60% of the Subject Tests</i>.
    </p>
    <p>
      The <strong>Subject Tests</strong> are two 50-minute individual exams
      consisting of 10 short answer questions. The subjects offered are
      <strong>
        Algebra, Calculus, Discrete (Number Theory & Combinatorics), and
        Geometry
      </strong>
    </p>
    <p>
      The <strong>Guts Round</strong> is an 80 minute live-scored team exam consisting
      of 9 series of 3 questions each, whereby teams must submit answers to a previous
      round in order to gain access to the next. Subsequent rounds are both harder
      and worth more points than previous rounds.
    </p>
  </section>

  <section id="anti-cheating-measures">
    <h2>Anti-Cheating Measures</h2>
    <p>
      This year, SMT Online is implementing additional anti-cheating measures to
      ensure a fair competition. These measures include, but are not limited to:
    </p>
    <ul>
      <li>
        <strong>Zoom Breakout Rooms:</strong> During tests, participants will be
        in Zoom breakout rooms, and they must have both screen sharing and their
        video cameras on at all times.
      </li>
      <li>
        If your device does not have a video camera, please let us know in
        advance. You also must record yourself with the second camera, described
        below.
      </li>
      <li>
        <strong>Scratch Work Submissions:</strong> Students will be required to submit
        their scratch work after the completion of each test. This scratch work should
        make the student's thought process for each problem reasonably clear.
      </li>
      <li>
        <strong>Post-tournament review:</strong> After the tournament, students and
        teams flagged as suspicious will be reviewed for potential cheating.
      </li>
    </ul>
    <p>
      During and after tournament day, SMT will look for patterns of suspicious
      behavior. If substantial evidence suggests that a participant may have
      cheated, they will be disqualified <strong>unless</strong> they can provide
      recording(s) that satisfy the following requirements:
    </p>
    <ul>
      <li>
        The participant's screen and hands are visible for the full period of
        the test. This applies to <strong>all</strong> test-taking sessions.
      </li>
      <li>
        Each round must be contained in <strong>one</strong> continuous recording.
        Separate rounds may have their own recordings.
      </li>
      <li>All rounds must be recorded.</li>
    </ul>
    <p>
      Affected participants will be contacted by Wednesday, April 16, and must
      submit satisfactory recordings within 48 hours.
    </p>
    <p>
      Furthermore, if SMT has strong evidence that cheating occurred
      systematically throughout a team, then that team will be prohibited from
      participating in any SMT events for one year.
    </p>
  </section>
</EventGuide>
