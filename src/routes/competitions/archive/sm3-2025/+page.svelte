<script>
  import EventGuide from '$lib/components/EventGuide.svelte'
  import FormattedTable from '$lib/components/FormattedTable.svelte'
  import Questions from '$lib/FAQ-sm3-2025.json'

  const scheduleData = [
    ['Event', 'Time', 'Students', 'Students', 'Students', 'Parents/Coaches'],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>10/25<br><i style='font-size: 80%'>Tournament Day</i>",
      '9:00 AM',
      'Check-In',
      'Check-In',
      'Check-In',
      'Check-In',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>10/25<br><i style='font-size: 80%'>Tournament Day</i>",
      '9:30 AM',
      'Opening Ceremony',
      'Opening Ceremony',
      'Opening Ceremony',
      'Opening Ceremony',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>10/25<br><i style='font-size: 80%'>Tournament Day</i>",
      '10:15 AM',
      'Treelay Round',
      'Treelay Round',
      'Treelay Round',
      'Scoreboard Viewing / Unstructured Time',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>10/25<br><i style='font-size: 80%'>Tournament Day</i>",
      '11:30 AM',
      'Activities',
      'Activities',
      'Activities',
      'Unstructured Time',
    ],

    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>10/25<br><i style='font-size: 80%'>Tournament Day</i>",
      '12:45 PM',
      'Lunch Break',
      'Lunch Break',
      'Lunch Break',
      'Lunch Break',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>10/25<br><i style='font-size: 80%'>Tournament Day</i>",
      '1:45 PM',
      'Puzzlehunt',
      'Puzzlehunt',
      'Puzzlehunt',
      'Puzzlehunt',
    ],
    [
      "<font style='font-size: 150%'>Saturday Tournament</font><br>10/25<br><i style='font-size: 80%'>Tournament Day</i>",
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
  title="Stanford Mini Math Meet (SM3) 2025"
  year={2025}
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
        <dd>October 25th, 2025</dd>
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
      *Eventbrite charges around $2.00 per student in service fees.
      <br />
    </p>
    <a
      class="text-link"
      target="_blank"
      rel="noreferrer"
      href={'mailto:stanfordmathtournament@gmail.com'}>Questions? Email us!</a
    ><img
      class="official"
      src="/SM3OFFICIALLOGO_vectorized.svg"
      alt="SM3 logo"
    /><a class="text-link" href="/past-tests/SM3/2025">View SM3 solutions</a>
  </section>

  <section id="signup-information">
    <h2>Signup Information</h2>
    <p>
      SM3 will have <b>200 students</b> (~50 teams) competing in-person at Stanford.
    </p>
    <h3>Closed Registration</h3>
    <p>
      The
      <b>closed registration</b> phase has concluded. Schools currently in
      contact with our organizing team can continue to sign up. Questions should
      continue to be sent to
      <a href="mailto:info@stanfordmathtournament.org"
        >info@stanfordmathtournament.org</a
      >.
    </p>
    <h3>Open Registration</h3>
    <p>
      Open registration begins on
      <b>Monday, September 29th</b> at 10 am Pacific. At this time, a
      registration form will be sent out to the SMT mailing list. The link to
      register is also <a href="https://forms.gle/8TCVsQ8pPbWsVwmi8">here</a> and
      below. It will be first-come, first-served. There will also be a waitlist.
      On Tuesday, October 14th, teams will be informed of their registration status
      and sent further payment instructions if necessary.
    </p>
    <p>
      <i
        >SM3's purpose is to provide a math event for schools that are low
        income or historically underrepresented in mathematics. The environment
        may be less competitive than other middle school math events.</i
      >
    </p>
    <p>
      <i
        >This selection process is only for SM3 2025, not for SMT 2026 or SMT
        2026 Online. These selection criteria are not final; they may change as
        we work to promote diversity. Decisions made by SMT are final and
        non-negotiable.</i
      >
    </p>
    <p><i>Last updated on 10/7/2025</i></p>
    <a
      class="text-link"
      target="_blank"
      rel="noreferrer"
      href={'https://forms.gle/8TCVsQ8pPbWsVwmi8'}
      >2025 registration form (archived)</a
    >
  </section>

  <section id="registration-timeline">
    <h2>Registration Timeline</h2>
    -->
    <ol class="timeline">
      <li>
        <strong>August 11th, 2025:</strong> Closed Registration Begins
        <br />
      </li>
      <li>
        <strong>September 29th, 2025:</strong> 10am Pacific: Open Registration Begins
      </li>
      <li>
        <strong>October 14th, 2025:</strong> Notification of Open Registration Status
      </li>
      <li>
        <strong>October 19th, 2025:</strong> Deadline for teams to finish registration
        & confirm their spots
      </li>
      <li>
        <strong>October 25, 2025:</strong> SM3 tournament day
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
    <p>
      Students at SMT will participate in <strong>three different events</strong
      >. All students will the Treelay Round and Puzzlehunt. After the Treelay
      Round and before lunch, students will be able to choose another activity.
      This activity will be chosen during signup and cannot be changed
      afterwards.
    </p>
    <p>
      The <strong>Treelay Round</strong> is a fast paced 40 minute round consisting
      of a total of 40 questions where students race through the problems utilizing
      various power ups sprinkled throughout. Teams start out with five questions
      and for each correct answer they hand in, they get another question. Teams
      get three attempts for each question. Once the 3 attempts are used up, the
      team will automatically receive another problem and cannot resubmit again.
      They will also receive randomized power ups that will be explained during the
      competition to use. Each correct answer defaults to 1 point, and power ups
      may have the ability to change this.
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
    <p>
      <strong>Additional Activities!</strong> <br />
      After the Treelay Round ends and before lunch, students will participate in
      other activities.
    </p>
    <p />
  </section>
</EventGuide>
