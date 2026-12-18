// @vitest-environment node
import { expect, it } from 'vitest'
import { getCounter } from '../src/index'

it('returns null without DOM globals', () => {
  expect(getCounter(null)).toBeNull()
  expect(getCounter(undefined)).toBeNull()
})
