<script>
  import EventGuide from '$lib/components/EventGuide.svelte'
  import FormattedTable from '$lib/components/FormattedTable.svelte'
  import Questions from '$lib/FAQ-sm3-2026.json'

  const scheduleData = [
    ['Event', 'Time', 'Students', 'Students', 'Students', 'Parents/Coaches'],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>11/7<br><i style='font-size: 80%'>Tournament Day</i>",
      '8:30 AM',
      'Check-In',
      'Check-In',
      'Check-In',
      'Check-In',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>11/7<br><i style='font-size: 80%'>Tournament Day</i>",
      '9:00 AM',
      'Opening Ceremony',
      'Opening Ceremony',
      'Opening Ceremony',
      'Opening Ceremony',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>11/7<br><i style='font-size: 80%'>Tournament Day</i>",
      '9:30 AM',
      'Bingo Round',
      'Bingo Round',
      'Bingo Round',
      'Tours / Unstructured Time',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>11/7<br><i style='font-size: 80%'>Tournament Day</i>",
      '11:30 AM',
      'Hidden Gems',
      'Hidden Gems',
      'Hidden Gems',
      'Scoreboard Viewing / Unstructured Time',
    ],

    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>11/7<br><i style='font-size: 80%'>Tournament Day</i>",
      '12:30 PM',
      'Lunch Break',
      'Lunch Break',
      'Lunch Break',
      'Lunch Break',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>11/7<br><i style='font-size: 80%'>Tournament Day</i>",
      '1:45 PM',
      'Puzzlehunt',
      'Activities',
      'Activities',
      'Puzzlehunt / Unstructured Time',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>11/7<br><i style='font-size: 80%'>Tournament Day</i>",
      '4:30 PM',
      'Awards',
      'Awards',
      'Awards',
      'Awards',
    ],
  ]
  const sections = [
    ['overview', 'Overview'],
    ['signup-information', 'Signup Information'],
    ['registration-timeline', 'Registration Timeline'],
    ['sm3-schedule', 'SM3 Schedule'],
    ['event-information', 'Event Information'],
  ]
</script>

<EventGuide
  title="Stanford Mini Math Meet (SM3) 2026"
  year={2026}
  middle
  {sections}
  questions={Questions}
>
  <section id="overview">
    <h2>Overview</h2>
    <dl>
      <div>
        <dt>Objective</dt>
        <dd>
          Provide an engaging math event for younger students who have <b
            >minimal competitive math experience
          </b>
        </dd>
      </div>
      <div>
        <dt>Date</dt>
        <dd>November 7th, 2026</dd>
      </div>
      <div>
        <dt>Location</dt>
        <dd>Stanford University</dd>
      </div>
      <div>
        <dt>Who</dt>
        <dd>Middle School students residing within the United States</dd>
      </div>
      <div>
        <dt>Team size</dt>
        <dd>4</dd>
      </div>
      <div>
        <dt>Cost</dt>
        <dd>$40 per team* (Financial aid available upon request!)</dd>
      </div>
    </dl>
    <p>
      *Humanitix charges around $2.00 per student in service fees.
      <br />
    </p>
    <a
      class="text-link"
      target="_blank"
      rel="noreferrer"
      href={'mailto:info@stanfordmathtournament.org'}>Questions? Email us!</a
    ><img
      class="official"
      src="/SM3OFFICIALLOGO_vectorized.svg"
      alt="SM3 logo"
    />
  </section>

  <section id="signup-information">
    <h2>Signup Information</h2>
    <p>
      SM3 will have <b>300 students</b> (~70 teams) competing in-person at Stanford.
    </p>
    <h3>Closed Registration</h3>
    <p>
      Signups are limited to Bay Area middle schools from areas that are <b
        >low income
      </b>or <b>historically underrepresented in mathematics</b>. If you believe
      your school should register in this phase, please reach out to us at
      <a href="mailto:info@stanfordmathtournament.org"
        >info@stanfordmathtournament.org</a
      >.
    </p>
    <h3>Open Registration</h3>
    <p>
      Open registration begins on
      <b>Monday, September 28th</b> at 10 am Pacific. At this time, a registration
      form will be sent out to the SMT mailing list and posted on this webpage. It
      will be first-come, first-served. There will also be a waitlist. On Tuesday,
      October 20th, teams will be informed of their registration status and sent
      further payment instructions if necessary.
    </p>
    <p>
      <i
        >This selection process is only for SM3 2026, not for SMT 2027 or SMT
        2027 Online. These selection criteria are not final; they may change as
        we work to promote diversity. Decisions made by SMT are final and
        non-negotiable.</i
      >
    </p>
    <p><i>Last updated on 8/29/2026</i></p>
    <a
      class="text-link"
      target="_blank"
      rel="noreferrer"
      href={'https://forms.gle/qgzo3i2H9trWgrxHA'}
      >2026 registration form (closed)</a
    >
  </section>

  <section id="registration-timeline">
    <h2>Registration Timeline</h2>
    <ol class="timeline">
      <li>
        <strong>August 10th, 2026:</strong> Closed Registration Begins
        <br />
      </li>
      <li>
        <strong>September 28th, 2026:</strong> 10am Pacific: Open Registration Begins
      </li>
      <li>
        <strong>October 20th, 2026:</strong> Notification of Open Registration Status
      </li>
      <li>
        <strong>October 30th, 2026:</strong> Deadline for teams to finish registration
        & confirm their spots
      </li>
      <li>
        <strong>November 7th, 2026:</strong> SM3 tournament day
      </li>
    </ol>
  </section>

  <section id="sm3-schedule">
    <h2>SM3 Schedule</h2>
    <FormattedTable data={scheduleData} label="SM3 Schedule" />
    <p>
      <i>
        *Schedule and activities subject to change. Note that there is built-in
        buffer time to explain instructions and assist with technical
        difficulties.
      </i>
    </p>
  </section>

  <section id="event-information">
    <h2>Event Information</h2>
    In the morning, all students will participate in the same two rounds:<strong
      >Hidden Gems</strong
    >
    and <strong>Bingo</strong>.
    <p>
      <strong>Hidden Gems</strong>: Students play a strategic problem-solving
      game in which teams aim to maximize their total score by solving problems
      and making strategic decisions. Each question's numerical answer
      determines its point value. Success requires not only problem-solving
      ability but also strategic judgment.
    </p>
    <p>
      <strong>Bingo</strong>: Students compete to complete bingos and blackouts
      in a 7x7 bingo board, and will get points for each bingo and problem they
      complete. The team with the most amount of points at the end of 60 minutes
      wins.
    </p>
    <p>
      <strong>Additional Activities!</strong> <br />
      After lunch, students will participate in additional activities or SM3 Puzzlehunt.
    </p>
    <p>
      <strong>Puzzlehunt</strong> will be a series of puzzles related to SM3's
      theme. Teams will race outdoors to solve a variety of unique puzzles
      across Stanford's campus. If you've never done a puzzle hunt before, check
      out <a href="https://yukihunt.club">yukihunt.club </a>
      for a beginner-friendly introduction! SMT's guide to common puzzlehunting ciphers
      is attached
      <a
        href="https://docs.google.com/document/d/1DAc4izjhWIMqdf5GQ4g5XsinhTxAu5eCiwXJ1dq33Ww/edit?usp=sharing"
        >here</a
      >.
    </p>
  </section>
</EventGuide>
