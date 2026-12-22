import { describe, expect, it } from 'vitest'
import { getExperience, PROJECTS } from './portfolio'

describe('getExperience', () => {
  it.each([
    ['2024-08-31', 0, 1],
    ['2025-07-01', 1, 0],
    ['2026-12-22', 2, 5],
    ['2027-01-01', 2, 6],
  ])('compte les mois calendaires inclus au %s', (date, years, months) => {
    expect(getExperience(new Date(`${date}T12:00:00`))).toEqual({ years, months })
  })
})

describe('PROJECTS', () => {
  it('a des identifiants uniques', () => {
    const ids = PROJECTS.map((project) => project.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('ne pointe que vers des liens https', () => {
    const urls = PROJECTS.flatMap((project) => [
      ...('demoUrl' in project ? [project.demoUrl] : []),
      ...project.sources.map((source) => source.url),
    ])
    expect(urls.filter((url) => !url.startsWith('https://'))).toEqual([])
  })
})
