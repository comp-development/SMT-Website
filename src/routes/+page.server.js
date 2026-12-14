import { fail } from '@sveltejs/kit'
import { env } from '$env/dynamic/private'

export const actions = {
  subscribe: async ({ request }) => {
    const form = await request.formData()
    const field = (name) => String(form.get(name) ?? '').trim()
    const firstName = field('firstName'),
      lastName = field('lastName'),
      email = field('email'),
      grade = field('grade')
    if (
      field('website') ||
      !firstName ||
      !lastName ||
      firstName.length > 100 ||
      lastName.length > 100 ||
      email.length > 254 ||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ||
      !/^([1-9]|1[0-2]|13\+)$/.test(grade)
    )
      return fail(400)
    const key = env.USESEND_AUTH || env.VITE_USESEND_AUTH
    if (!key) return fail(503)
    try {
      const response = await fetch(
        'https://app.usesend.com/api/v1/contactBooks/cmiu0u2c2018npi3gh7mtmcb3/contacts',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${key}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            firstName,
            lastName,
            email,
            properties: { grade },
          }),
          signal: AbortSignal.timeout(10000),
        }
      )
      if (!response.ok) return fail(502)
      return { success: true }
    } catch {
      return fail(502)
    }
  },
}
