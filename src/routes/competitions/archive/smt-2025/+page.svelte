<script>
  import EventGuide from '$lib/components/EventGuide.svelte'
  import FormattedTable from '$lib/components/FormattedTable.svelte'
  import Questions from '$lib/FAQ-smt-2025.json'

  const scheduleData = [
    ['Event', 'Time', 'Students', 'Students', 'Students', 'Parents/Coaches'],
    [
      "<font style='font-size: 150%'>Problem of the Day</font><br>4/7 - 4/11<br><i style='font-size: 80%'>Unique and challenging problems leading up to the tournament</i>",
      'Monday, 4/8',
      'PotD #1',
      'PotD #1',
      'PotD #1',
      'N/A',
    ],
    [
      "<font style='font-size: 150%'>Problem of the Day</font><br>4/7 - 4/11<br><i style='font-size: 80%'>Unique and challenging problems leading up to the tournament</i>",
      'Tuesday, 4/9',
      'PotD #2',
      'PotD #2',
      'PotD #2',
      'N/A',
    ],
    [
      "<font style='font-size: 150%'>Problem of the Day</font><br>4/7 - 4/11<br><i style='font-size: 80%'>Unique and challenging problems leading up to the tournament</i>",
      'Wednesday, 4/10',
      'PotD #3',
      'PotD #3',
      'PotD #3',
      'N/A',
    ],
    [
      "<font style='font-size: 150%'>Problem of the Day</font><br>4/7 - 4/11<br><i style='font-size: 80%'>Unique and challenging problems leading up to the tournament</i>",
      'Thursday, 4/11',
      'PotD #4',
      'PotD #4',
      'PotD #4',
      'N/A',
    ],
    [
      "<font style='font-size: 150%'>Problem of the Day</font><br>4/7 - 4/11<br><i style='font-size: 80%'>Unique and challenging problems leading up to the tournament</i>",
      'Friday, 4/12',
      'PotD #5',
      'PotD #5',
      'PotD #5',
      'N/A',
    ],
    [
      "<font style='font-size: 150%'>Friday Fun Functions [ƒ<sup>3</sup>]</font><br>4/11<br><i style='font-size: 80%'>Optional Social<br>Events</i>",
      '3:30 PM',
      'Early Check-In',
      'Early Check-In',
      'Early Check-In',
      'Early Check-In',
    ],
    [
      "<font style='font-size: 150%'>Friday Fun Functions [ƒ<sup>3</sup>]</font><br>4/11<br><i style='font-size: 80%'>Optional Social<br>Events</i>",
      '4:30 PM',
      'Are You Smarter Than an SMT Organizer?',
      'Puzzle Hunt',
      'Stanford Tours',
      'Stanford Tours',
    ],
    [
      "<font style='font-size: 150%'>Friday Fun Functions [ƒ<sup>3</sup>]</font><br>4/11<br><i style='font-size: 80%'>Optional Social<br>Events</i>",
      '6:00 PM',
      'Origami Relay',
      'Puzzle Hunt',
      'Math Games',
      'Math Games',
    ],
    [
      "<font style='font-size: 150%'>Friday Fun Functions [ƒ<sup>3</sup>]</font><br>4/11<br><i style='font-size: 80%'>Optional Social<br>Events</i>",
      '7:30 PM',
      'Dinner',
      'Dinner',
      'Dinner',
      'Dinner',
    ],
    [
      "<font style='font-size: 150%'>Friday Fun Functions [ƒ<sup>3</sup>]</font><br>4/11<br><i style='font-size: 80%'>Optional Social<br>Events</i>",
      '8:00 PM',
      'Board Games',
      'Board Games',
      'Integration Bee Qualifiers',
      'Integration Bee Qualifiers',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>4/12<br><i style='font-size: 80%'>Tournament Day</i>",
      '7:00 AM',
      'Check-In',
      'Check-In',
      'Check-In',
      'Check-In',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>4/12<br><i style='font-size: 80%'>Tournament Day</i>",
      '8:00 AM',
      'Opening Ceremony',
      'Opening Ceremony',
      'Opening Ceremony',
      'Opening Ceremony',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>4/12<br><i style='font-size: 80%'>Tournament Day</i>",
      '8:30 AM',
      'Power Round',
      'Power Round',
      'Power Round',
      'Student Panel',
    ],

    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>4/12<br><i style='font-size: 80%'>Tournament Day</i>",
      '10:00 AM',
      'Team Round',
      'Team Round',
      'Team Round',
      'Unstructured Time',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>4/12<br><i style='font-size: 80%'>Tournament Day</i>",
      '11:00 AM',
      'Lunch Break',
      'Lunch Break',
      'Lunch Break',
      'Lunch Break',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>4/12<br><i style='font-size: 80%'>Tournament Day</i>",
      '12:00 PM',
      'Subject Test #1',
      'Subject Test #1',
      'General Test',
      'Unstructured Time',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>4/12<br><i style='font-size: 80%'>Tournament Day</i>",
      '1:00 PM',
      'Subject Test #2',
      'Subject Test #2',
      'General Test',
      'Unstructured Time',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>4/12<br><i style='font-size: 80%'>Tournament Day</i>",
      '2:00 PM',
      'Guts Round',
      'Guts Round',
      'Guts Round',
      'Guts Scoreboard Livestream',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>4/12<br><i style='font-size: 80%'>Tournament Day</i>",
      '4:00 PM',
      'Math Talk w/ Tadashi Tokieda',
      'Integration Bee Finals',
      'Estimathon',
      'Unstructured Time',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>4/12<br><i style='font-size: 80%'>Tournament Day</i>",
      '5:30 PM',
      'Awards',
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
      "80'",
      '30%',
    ],
    [
      'Team',
      'Team',
      "<i style='font-size:80%'>Team</i><br>Short Answer",
      '15',
      "50'",
      '20%',
    ],
    [
      'Individual',
      'General',
      "<i style='font-size:80%'>Individual</i><br>Mixed topics<br><i style='font-size:80%'>Worth 60% of Subject Tests</i>",
      '25',
      "110'",
      '30%',
    ],
    [
      'Individual',
      'Subject',
      "<i style='font-size:80%'>Individual</i><br><font style='font-size: 100%'>Algebra&nbsp|&nbspCalculus&nbsp|&nbspDiscrete&nbsp|&nbspGeometry</font><br><i style='font-size:80%'>Pick two</i>",
      '10',
      "50'",
      '30%',
    ],
    [
      'Guts',
      'Guts',
      "<i style='font-size:80%'>Team</i><br>Live-scored",
      "32<br><i style='font-size:80%'>8 sets of 4</i>",
      "80'",
      '20%',
    ],
  ]

  const formLink = 'https://link.StanfordMathTournament.org/apply'
  const sections = [
    ['overview', 'Overview'],
    ['application-information', 'Application Information'],
    ['registration-timeline', 'Registration Timeline'],
    ['contest-schedule', 'Contest Schedule'],
    ['test-information', 'Test Information'],
  ]
</script>

<EventGuide
  title="Stanford Math Tournament 2025"
  year={2025}
  {sections}
  questions={Questions}
>
  <section id="overview">
    <h2>Overview</h2>
    <dl>
      <div>
        <dt>Date</dt>
        <dd>April 11-12, 2025</dd>
      </div>
      <div>
        <dt>Location</dt>
        <dd>Stanford University</dd>
      </div>
      <div>
        <dt>Who</dt>
        <dd>High School students residing within the United States</dd>
      </div>
      <div>
        <dt>Team size</dt>
        <dd>5-6</dd>
      </div>
      <div>
        <dt>Cost</dt>
        <dd>$20 per student* (Financial aid available upon request!)</dd>
      </div>
    </dl>
    <p><i>Applications for SMT 2025 are now closed. </i></p>
  </section>

  <section id="application-information">
    <h2>Application Information</h2>
    <p>
      SMT 2026 will be inviting <b>800 students</b> (~130-160 teams) from around
      the United States to compete in-person at Stanford. We are
      <b>now accepting applications</b>
      for our in-person tournament from
      <b>schools, local mathematical organizations, and individuals</b>
      from the United States. Students who are unable to participate in-person are
      invited to register for our
      <a href="/competitions/archive/smt-2025-online">online tournament</a>.
    </p>
    <h3>Schools</h3>
    <p>
      Students are highly encouraged to participate in SMT 2025 as part of their <b
        >school team</b
      >. Students whose school is sending a team to SMT must attend with their
      school. Homeschooled students are considered to be a part of their local
      public school.
      <i
        >Please note that we will only accept school teams with exactly 5 or 6
        participants. If you have fewer than 5 members, consider applying as
        individuals.</i
      >
    </p>
    <h3>Local Established Mathematical Organizations</h3>
    <p>
      Students who do not have the opportunity to participate in SMT as part of
      their school may participate as part of a <b
        >local established mathematical organization</b
      >, defined as organizations with students located in a 50 mile radius of
      its headquarters that (1) conduct mathematical enrichment activities
      beyond competition participation and (2) provide clear avenues for any
      student to get involved.
      <i
        >Please note that we will only accept teams with exactly 5 or 6
        participants. If you have fewer than 5 members, consider applying as
        individuals.</i
      >
    </p>
    <h3>Individuals</h3>
    <p>
      If your school is not sending a team to SMT 2026 in-person and you can't
      find or form a local organization to participate with, you may register as
      an <b>individual competitor</b>. Students who register as individuals will
      be placed in a team with 5 other individual competitors, based on
      geographic proximity. Individuals may have a lower chance of being
      accepted to compete in SMT than students participating as part of a school
      or organization.
    </p>
    <h3>Selection Method</h3>
    <p>
      We will reserve spots for <b>top school teams</b> (non-orgs) from SMT 2025
      and for teams that are <b>low-income</b> and/or
      <b>historically underrepresented</b> in mathematics. The rest of the spots
      will be assigned via a lottery, with preference given to school-based teams,
      followed by local organizations and individuals.
    </p>
    <p>
      <i
        >These criteria only apply for SMT 2026 in-person, not for SMT 2026
        Online. These selection criteria are not final; they may change as we
        work to promote both diversity and a competitive spirit. Decisions made
        by SMT are final and non-negotiable.</i
      >
    </p>
    <p><i>Last updated on 12/7/2024</i></p>
  </section>

  <section id="registration-timeline">
    <h2>Registration Timeline</h2>
    <ol class="timeline">
      <li>
        <strong>December 7, 2024:</strong> In-person application form opens
        <a href={formLink} target="_blank">here</a>
      </li>
      <li>
        <strong>March 2, 2025 at 11:59 PM PT:</strong> Application deadline
      </li>
      <li>
        <strong>March 7, 2025:</strong> Announcement of teams selected for in-person
        competition
      </li>
      <li>
        <strong>March 14, 2025:</strong> Deadline for selected teams to register
        & confirm their spots
      </li>
      <li>
        <strong>April 11, 2025:</strong> Optional Social Activities
      </li>
      <li>
        <strong>April 12, 2025:</strong> SMT tournament day
      </li>
    </ol>
  </section>

  <section id="contest-schedule">
    <h2>Contest Schedule</h2>
    <FormattedTable data={scheduleData} label="Contest Schedule" />
    <p>
      <i>
        *Schedule and activities subject to change. Note that there is built-in
        buffer time to explain instructions and assist with technical
        difficulties.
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
</EventGuide>
