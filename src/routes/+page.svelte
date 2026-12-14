<script>
  import { current, mini } from '$lib/editions'
  import Arrow from '$lib/components/Arrow.svelte'
</script>

<svelte:head><title>Stanford Math Tournament</title></svelte:head>
<div class="intro wrap">
  <h1 aria-label="Stanford Math Tournament {current.year}">
    Stanford<br />Math
    <span class="year"
      ><svg aria-hidden="true" viewBox="0 0 162 79" preserveAspectRatio="none"
        ><path
          d="M3 41C5 16 49 4 87 4S163 17 159 40 125 75 76 75 0 59 3 41Z"
          stroke="currentColor"
          fill="var(--accent)"
          stroke-width="2.6"
        /><path
          d="M23 18Q56 -1 102 4"
          fill="none"
          stroke="currentColor"
          stroke-width="2.7"
          stroke-linecap="round"
        /></svg
      >{current.year}</span
    ><br />Tournament
  </h1>
  <p>
    A math tournament organized by Stanford students, held on campus for US high
    schoolers and online for students worldwide.
  </p>
  <div class="row">
    <a class="primary" href="#events"
      >SMT {current.year} details
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        stroke="currentColor"
        fill="none"
        stroke-width="2.1"><path d="M2 10H18M11 3 18 10 11 17" /></svg
      ></a
    >
    <a class="secondary" href="/past-tests/problems"
      >Past problems <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        stroke="currentColor"
        fill="none"
        stroke-width="2.1"><path d="M3 17 17 3M4 3H17V16" /></svg
      ></a
    >
  </div>
  <div class="visual">
    <div class="doodle tracks">
      <img src={current.track} alt="" /><img src={current.track} alt="" /><img
        src={current.track}
        alt=""
      />
    </div>
    <div class="print">
      <img
        src={current.poster}
        alt={current.alt}
        width="998"
        height="1253"
        fetchpriority="high"
      />
    </div>
    <svg
      aria-hidden="true"
      class="doodle burst"
      viewBox="0 0 65 80"
      stroke="currentColor"
      fill="var(--accent)"
      stroke-linecap="round"
      stroke-width="2.5"
      ><path
        d="M24 0Q24 29 47 32Q25 33 24 65Q22 34 0 32Q23 30 24 0ZM51 46Q52 60 63 62Q52 63 51 78Q49 64 39 62Q50 60 51 46Z"
      /></svg
    >
    <div class="sticker"><img src={current.sticker} alt="" /></div>
  </div>
</div>
<svg
  aria-hidden="true"
  class="wave"
  preserveAspectRatio="none"
  viewBox="0 0 1200 25"
  fill="var(--tint)"
  ><path
    d="M0 12Q20 -7 40 12T80 12T120 12T160 12T200 12T240 12T280 12T320 12T360 12T400 12T440 12T480 12T520 12T560 12T600 12T640 12T680 12T720 12T760 12T800 12T840 12T880 12T920 12T960 12T1000 12T1040 12T1080 12T1120 12T1160 12T1200 12V26H0Z"
  /></svg
>
<section class="events" id="events">
  <div class="wrap">
    <div class="head">
      <h2>How to compete</h2>
      <div class="date">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.9"
          stroke-linecap="round"
          ><rect x="2" y="4" width="20" height="17" rx="3" /><path
            d="M2 10H22M7 2V7M17 2V7M7 15H9M14 15H16"
          /></svg
        >{current.year} dates coming soon
      </div>
    </div>
    <div class="choices">
      <details>
        <summary>
          <svg
            aria-hidden="true"
            class="icon"
            viewBox="0 0 100 90"
            fill="var(--accent)"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              d="M7 80H95M65 78V24H88V78M60 24Q75 -9 93 24Z"
              fill="var(--highlight)"
            /><path d="M61 25H92M71 34V40M77 34V40M83 34V40M65 48H88" /><path
              d="M10 79V48H75V79Z"
            /><path fill="var(--highlight)" d="M4 50 17 36H66L81 50Z" /><path
              fill="var(--paper)"
              d="M17 79V67a6 7 0 0 1 12 0V79ZM36 79V67a6 7 0 0 1 12 0V79ZM55 79V67a6 7 0 0 1 12 0V79Z"
            /><path
              d="M20 6Q21 19 31 19Q21 20 20 31Q19 20 9 19Q19 17 20 6Z"
            /></svg
          >
          <span><b>At Stanford</b>US high school students</span><svg
            aria-hidden="true"
            class="plus"
            viewBox="0 0 24 24"
            ><path
              d="M12 3v18M3 12h18"
              stroke="currentColor"
              stroke-width="2.4"
              stroke-linecap="round"
            /></svg
          ></summary
        >
        <p>
          About 800 US high schoolers compete on campus in teams of 5–6. Apply
          through your school, a qualifying local math organization, or
          individually for team matching. The $30 fee includes a shirt, Friday
          dinner, and Saturday lunch, and financial aid is available.
          Applications are not open yet.
        </p>
        <a class="text-link" href={current.campus}>SMT at Stanford <Arrow /></a>
      </details>
      <details>
        <summary
          ><svg
            aria-hidden="true"
            class="icon"
            viewBox="0 0 100 90"
            fill="var(--highlight)"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="3"
            ><rect x="10" y="13" width="77" height="56" rx="6" /><path
              d="M2 69H96Q94 80 86 80H13Q5 80 2 69Z"
              fill="var(--accent)"
            /><circle cx="48" cy="41" r="20" fill="var(--paper)" /><ellipse
              cx="48"
              cy="41"
              rx="10"
              ry="20"
              fill="none"
            /><path
              d="M28 41H68M33 28Q48 36 63 28M33 54Q48 46 63 54"
              fill="none"
            /><path d="M66 48 97 58 84 62 80 78Z" fill="var(--accent)" /></svg
          >
          <span><b>Online</b>High school and younger, worldwide</span><svg
            aria-hidden="true"
            class="plus"
            viewBox="0 0 24 24"
            ><path
              d="M12 3v18M3 12h18"
              stroke="currentColor"
              stroke-width="2.4"
              stroke-linecap="round"
            /></svg
          ></summary
        >
        <p>
          High school and younger students anywhere in the world compete on
          Pacific time in teams of 5–6. Register on your own or with teammates
          from any school. Entry is $25–35 per student, and registration is not
          open yet.
        </p>
        <a class="text-link" href={current.online}>SMT Online <Arrow /></a>
      </details>
    </div>
  </div>
</section>
<div class="archive wrap">
  <img src={mini.crest} alt="{mini.year} Stanford Mini Math Meet crest" />
  <div>
    <h2>Stanford Mini Math Meet</h2>
    <p>
      SM3 introduces US middle schoolers with little prior contest experience to
      math competitions on campus. In November {mini.year}, teams of four took
      part in Hidden Gems, Bingo, and a Puzzlehunt.
    </p>
    <a class="text-link" href={mini.url}>See SM3 {mini.year} <Arrow /></a>
  </div>
  <img src={mini.fossil} class="bone" alt="" />
</div>

<section class="about band">
  <div class="wrap">
    <div>
      <h2>What is SMT?</h2>
      <p>
        Stanford students run SMT to bring challenging team and individual math
        problems to students worldwide. Supported by the Stanford Undergraduate
        Mathematics Organization (SUMO) and the Stanford Department of
        Mathematics, the tournament drew more than 2,000 participants globally
        in 2025.
      </p>
      <a class="text-link" href="/our-team">Meet the team <Arrow /></a>
    </div>
    <figure>
      <img
        src="/sample-problem.png"
        alt="There are natural numbers a and b, where b is square-free, for which 20 + 1/(20 + 1/(20 + …)) = a + √b. What is a + √b?"
        loading="lazy"
      />
      <figcaption>
        <a class="text-link" href="/past-tests/problems"
          >See more past problems <Arrow /></a
        >
      </figcaption>
    </figure>
  </div>
</section>

<style>
  .intro {
    position: relative;
    padding: min(6.9vw, 102px) 0 min(8.2vw, 121px);
  }
  h1 {
    font-size: min(8.22vw, 121px);
    line-height: 0.926;
    margin-left: -0.04em;
    letter-spacing: -0.047em;
  }
  .year {
    display: inline-block;
    font: normal min(4.5vw, 66px) / 0.98 Hand;
    letter-spacing: -0.05em;
    vertical-align: 0.14em;
    position: relative;
    transform: rotate(-9deg);
    margin-left: min(1.7vw, 25px);
    isolation: isolate;
  }
  .year svg {
    max-width: none;
    width: 157%;
    height: 150%;
    left: -27%;
    top: -26%;
    position: absolute;
    z-index: -1;
    overflow: visible;
  }
  .intro p {
    width: min(39vw, 574px);
    font-size: clamp(17px, 1.62vw, 24px);
    line-height: 1.42;
    letter-spacing: -0.022em;
    margin: min(2.25vw, 33px) 0 min(2.15vw, 32px);
    color: var(--copy);
    text-wrap: pretty;
  }
  .row {
    gap: min(2.55vw, 38px);
  }
  .primary {
    background: var(--ink);
    color: var(--paper);
    border-color: var(--ink);
    padding: min(1.16vw, 17px) min(1.9vw, 28px);
    gap: min(1vw, 15px);
  }
  .row svg {
    width: min(1.5vw, 22px);
  }
  .secondary {
    border-bottom: 0.13vw solid;
    padding: min(0.25vw, 4px) 0;
  }
  a[href]:hover,
  summary:hover {
    opacity: 0.77;
    cursor: pointer;
  }
  .visual {
    position: absolute;
    right: min(1.3vw, 19px);
    top: 49%;
    width: min(34.85vw, 513px);
    transform: translateY(-50%) rotate(5.5deg);
    aspect-ratio: 998/1253;
  }
  .print {
    width: 100%;
    height: 100%;
    position: relative;
    padding: min(0.45vw, 7px);
    background: #fffaf0;
    box-shadow: 0.1vw min(0.22vw, 3px) min(0.7vw, 10px) #59271532,
      min(0.25vw, 4px) min(0.42vw, 6px) 0.05vw #9234521c;
  }
  .print:before {
    content: '';
    position: absolute;
    z-index: 3;
    left: 30%;
    top: max(-1.3vw, -19.12px);
    width: 39%;
    height: min(3.3vw, 49px);
    transform: rotate(-10deg);
    background: repeating-linear-gradient(
        64deg,
        #ffffff0f 0 min(0.45vw, 7px),
        #875d2311 min(0.45vw, 7px) min(0.54vw, 8px)
      ),
      #f3d397bf;
    clip-path: polygon(
      0 0,
      100% 0,
      99% 15%,
      100% 30%,
      99% 45%,
      100% 60%,
      99% 75%,
      100% 90%,
      99% 100%,
      0 100%,
      1% 88%,
      0 80%,
      1% 74%,
      0 64%,
      1% 53%,
      0 43%,
      1% 35%,
      0 22%,
      1% 15%
    );
  }
  .print > img {
    display: block;
    width: 100%;
    height: 100%;
  }

  .doodle {
    position: absolute;
  }
  .tracks {
    mix-blend-mode: multiply;
    left: max(-8.4vw, -123.56px);
    top: min(5vw, 74px);
    width: min(5vw, 74px);
    transform: rotate(-24deg);
  }
  .tracks img {
    mix-blend-mode: multiply;
    display: block;
    width: min(3vw, 44px);
    margin-bottom: min(1vw, 15px);
    transform: rotate(15deg);
  }
  .tracks img:nth-child(2) {
    margin-left: min(2.55vw, 38px);
    transform: rotate(42deg);
  }
  .tracks img:nth-child(3) {
    transform: rotate(-6deg);
  }
  .burst {
    right: max(-4.65vw, -68.4px);
    top: 13%;
    width: min(5vw, 74px);
    transform: rotate(15deg);
  }
  .sticker {
    position: absolute;
    left: max(-5.8vw, -85.32px);
    bottom: min(1.35vw, 20px);
    transform: rotate(-18deg);
    padding: min(0.58vw, 9px);
    background: var(--accent);
    border: 0.19vw solid var(--ink);
    box-shadow: 0 0 0 min(0.42vw, 6px) #fffdf0,
      0.2vw min(0.6vw, 9px) min(0.58vw, 9px) #32172167;
    border-radius: 50%;
    width: min(8.2vw, 121px);
    height: min(8.2vw, 121px);
    display: grid;
    place-items: center;
  }
  .sticker img {
    width: 96%;
    mix-blend-mode: multiply;
  }

  .wave {
    width: 100%;
    height: min(2.15vw, 32px);
    margin-bottom: max(-0.14vw, -2.06px);
  }
  .events {
    background: var(--tint);
    padding: min(3.4vw, 50px) 0 min(5.3vw, 78px);
  }
  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: min(2.15vw, 32px);
  }
  h2 {
    font-size: min(4.05vw, 60px);
  }
  .date {
    gap: min(0.7vw, 10px);
    font-size: clamp(14px, 1.25vw, 18px);
    font-weight: 700;
  }
  .date svg {
    width: min(1.7vw, 25px);
  }
  .choices {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: min(2.1vw, 31px);
  }
  details {
    border-top: var(--edge);
    padding: min(2.3vw, 34px) 0 0;
    align-self: start;
  }
  summary {
    display: flex;
    align-items: center;
    gap: min(1.65vw, 24px);
    list-style: none;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  summary b {
    font: 800 min(2.55vw, 38px) / 1.12 Fraunces;
    letter-spacing: -0.045em;
    display: block;
    margin-bottom: min(0.5vw, 7px);
  }
  summary span {
    font-size: clamp(15px, 1.27vw, 19px);
    line-height: 1.4;
    font-weight: 500;
  }
  summary .icon {
    width: min(6.35vw, 93px);
    flex-shrink: 0;
  }
  summary .plus {
    width: min(1.85vw, 27px);
    margin-left: auto;
    flex-shrink: 0;
  }
  details[open] .plus {
    transform: rotate(45deg);
  }
  details p {
    font-size: clamp(16px, 1.36vw, 20px);
    margin-top: min(1.6vw, 24px);
    padding-top: min(1.5vw, 22px);
    border-top: 1px solid;
    line-height: 1.55;
  }
  .archive {
    padding: min(4vw, 59px) 0 min(4.5vw, 66px);
    gap: min(3vw, 44px);
  }
  .archive img {
    width: min(13vw, 191px);
    mix-blend-mode: multiply;
  }
  .archive h2 {
    font-size: min(3vw, 44px);
    margin: min(0.65vw, 10px) 0 min(1vw, 15px);
  }
  .archive div {
    flex: 1;
  }
  .archive p {
    font-size: clamp(16px, 1.35vw, 20px);
    max-width: min(47vw, 691px);
  }
  .archive .bone {
    transform: rotate(8deg);
    width: min(12vw, 177px);
  }
  @media (max-width: 740px) {
    .intro {
      padding: 9vw 0 10vw;
      text-align: center;
    }
    h1 {
      font-size: 14.85vw;
      letter-spacing: -0.047em;
      line-height: 0.95;
    }
    .year {
      font-size: 8.8vw;
      margin-left: 3.7vw;
    }
    .intro p {
      width: 85vw;
      font-size: clamp(16px, 4.25vw, 20px);
      margin: 5vw auto;
      text-wrap: balance;
    }
    .row {
      justify-content: center;
      gap: 4vw;
    }
    .row svg {
      width: 4.2vw;
    }
    .primary {
      padding: 3.4vw 4.65vw;
    }
    .secondary {
      border-width: 1px;
    }
    .visual {
      width: 60vw;
      position: relative;
      margin: 12vw auto 0;
      transform: rotate(4deg);
      right: auto;
      top: auto;
    }
    .print {
      padding: 1vw;
      box-shadow: 0.5vw 0.8vw 2vw #59271540;
    }
    .print:before {
      height: 6vw;
      top: max(-2.2vw, -32.36px);
    }
    .sticker {
      width: 16vw;
      height: 16vw;
      left: max(-10vw, -147.1px);
      border-width: 0.4vw;
      padding: 1.3vw;
      box-shadow: 0 0 0 0.7vw #fffdf0, 0.2vw 1vw 1vw #32172167;
    }
    .tracks {
      left: max(-14vw, -205.94px);
      top: 10vw;
    }
    .tracks img {
      width: 5vw;
      margin-bottom: 2vw;
    }
    .tracks img:nth-child(2) {
      margin-left: 4vw;
    }
    .burst {
      width: 9vw;
      right: max(-9.2vw, -135.33px);
    }
    .events {
      padding: 8vw 0 10vw;
    }
    .head {
      display: block;
      margin-bottom: 5vw;
    }
    h2 {
      font-size: min(8.45vw, 46px);
    }
    .date {
      font-size: clamp(14px, 3.6vw, 18px);
      gap: 2vw;
      margin-top: 3vw;
    }
    .date svg {
      width: 4.8vw;
    }
    .choices {
      grid-template-columns: 1fr;
      gap: 4vw;
    }
    details {
      padding: 5vw 0 1vw;
    }
    summary {
      gap: 3.6vw;
    }
    summary b {
      font-size: 5.6vw;
      margin-bottom: 1vw;
    }
    summary span,
    details p {
      font-size: clamp(14px, 3.5vw, 18px);
    }
    summary .icon {
      width: 13vw;
    }
    summary .plus {
      width: 4vw;
    }
    details p {
      margin-top: 4vw;
      padding-top: 4vw;
    }
    .archive.wrap {
      display: grid;
      grid-template-columns: 1fr min(22vw, 110px);
      padding: 8vw 0;
      gap: 4vw;
    }
    .archive div {
      display: contents;
    }
    .archive img {
      grid-column: 2;
      grid-row: 1;
      width: 100%;
    }
    .archive p,
    .archive .text-link {
      grid-column: 1/-1;
      justify-self: start;
      margin: 0;
    }
    .archive .bone {
      display: none;
    }
    .archive h2 {
      grid-column: 1;
      grid-row: 1;
      margin: 0;
    }
    .archive p {
      font-size: clamp(14px, 3.5vw, 18px);
      max-width: none;
    }
  }

  .row,
  .archive,
  .date {
    display: flex;
    align-items: center;
  }
  .row a {
    display: inline-flex;
    align-items: center;
    text-decoration: none;
    font-weight: 700;
    gap: 0.65em;
    line-height: 1.2;
    font-size: clamp(15px, 1.3vw, 19px);
  }
  .primary {
    border-radius: 5px;
  }
  .row .primary:hover {
    opacity: 1;
    color: var(--ink);
    background: var(--accent);
  }
  .secondary:hover {
    border-color: var(--highlight);
  }
  details,
  .secondary {
    border-color: var(--ink);
  }

  .text-link {
    margin-top: 16px;
  }

  h1 {
    text-wrap: nowrap;
  }
  .archive img {
    align-self: center;
  }
  @media (min-width: 741px) and (max-width: 1000px) {
    .intro p {
      width: 44vw;
    }
    .intro {
      padding: 5.5vw 0 6.1vw;
    }
    .row a {
      font-size: 14px;
    }
    .row {
      gap: 1.5vw;
    }
    .row .primary {
      padding: 13px 16px;
    }
    .visual {
      width: 34vw;
    }
    .archive h2 {
      font-size: 30px;
    }
  }
  @media (max-width: 740px) {
    .row a {
      font-size: clamp(12px, 3.6vw, 17px);
      gap: 0.42em;
    }
    .visual {
      max-width: 380px;
    }
    .row .primary {
      padding: 0.94em 1.15em;
    }
    .row svg {
      width: 1.1em;
    }

    .archive h2 {
      font-size: clamp(27px, 8vw, 46px);
    }
  }

  .about .wrap {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6%;
    align-items: center;
  }
  .about p {
    margin-top: 20px;
    font-size: clamp(16px, 1.4vw, 21px);
  }
  figure img {
    border: 1.5px solid var(--ink);
    border-radius: 4px;
  }
  @media (max-width: 740px) {
    .about .wrap {
      grid-template-columns: 1fr;
      gap: 30px;
    }
  }
</style>
