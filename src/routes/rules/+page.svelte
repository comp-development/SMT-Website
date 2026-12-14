<script>
  import Intro from '$lib/components/Intro.svelte'
  import ResourceList from '$lib/components/ResourceList.svelte'
  import { current } from '$lib/editions'
  const testInfo =
    'https://docs.google.com/document/d/1CZOsMz27ZdP3Ftj3DoCS9h8yFcukC5eu3nzf7GMdfWs/edit?usp=sharing'
  const rulesScoring =
    'https://docs.google.com/document/d/1gHIbirfCyn_2qybVmC0AhN3l2z2UVybVmsdFw8-T8W4/edit?usp=sharing'
  const cheating =
    'https://docs.google.com/document/d/1wYJbRgsZYBsGPNTlu6QEsgIG0GbEviulDaI-3oFamZU/edit?usp=sharing'
  const answerformat =
    'https://docs.google.com/document/d/1TWJQIqpJzT7engSTAJ9dIphMcG07vevcqWbsKhVOMqg/edit?usp=sharing'
  const notation =
    'https://drive.google.com/file/d/1jhHz2K4yUsKICDj4HvRhcICmHrINb1hL/view?usp=sharing'

  const resources = [
    [
      'Test information',
      testInfo,
      'Compare the mathematical topics expected on each individual and team test.',
    ],
    [
      'Scoring',
      rulesScoring,
      'Find round durations, point values, tournament scoring, awards and the process for filing a protest.',
    ],
    [
      'Honor code',
      cheating,
      'Participants agree to uphold academic honesty and follow the Code of Conduct and the Stanford Honor Code.',
    ],
    [
      'Answer format',
      answerformat,
      'Check the required format before you submit. Only answers in the specified format receive credit.',
    ],
    [
      'Notation',
      notation,
      'Review the mathematical symbols and conventions used on SMT tests.',
    ],
  ]
</script>

<svelte:head><title>SMT rules</title></svelte:head>
<div class="wrap page">
  <Intro
    title="SMT rules"
    image={current.sticker}
    intro="Choosing a test or getting ready for tournament day? Start with the topics for each round, then review scoring and how to submit your answers."
  />
  <ResourceList {resources} />
</div>
