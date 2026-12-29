import { Jupiter, Mars, Mercury, Neptune, Pluto, Saturn, Uranus, Venus } from '@'

// JPL Horizons, geocentric, TT: Sun-target-observer angle (degrees) and illuminated fraction.
const ordinary = [
  ['Mercury', Mercury, 2461403.5, 5.5763, 0.9976339],
  ['Venus', Venus, 2461403.5, 93.3745, 0.4705692],
  ['Venus', Venus, 2461910.5, 151.2294, 0.0617230],
  ['Mars', Mars, 2461403.5, 31.9510, 0.9242505],
  ['Jupiter', Jupiter, 2461403.5, 8.0413, 0.9950838],
  ['Saturn', Saturn, 2461403.5, 5.9974, 0.9972633],
  ['Uranus', Uranus, 2461403.5, 1.6575, 0.9997908],
  ['Neptune', Neptune, 2461403.5, 1.8763, 0.9997319],
  ['Pluto', Pluto, 2461403.5, 0.7237, 0.9999601]
]

// The same, with the Sun, the Earth and the planet nearly aligned.
const aligned = [
  ['Mercury', Mercury, 2434871.5, 0.1433],
  ['Venus', Venus, 2457546.5, 0.0279],
  ['Mars', Mars, 2448569, 0.0566],
  ['Jupiter', Jupiter, 2463233, 0.0292],
  ['Saturn', Saturn, 2453384.5, 0.0039],
  ['Uranus', Uranus, 2461922.5, 0.0046],
  ['Neptune', Neptune, 2452670.5, 0.0020],
  ['Pluto', Pluto, 2458311.5, 0.0139]
]

describe('phase angle', () => {
  test.each(ordinary)('%s, ordinary position', (name, planet, jd, angle, fraction) => {
    expect(Math.abs(planet.getPhaseAngle(jd) - angle)).toBeLessThan(0.02)
    expect(planet.getIlluminatedFraction(jd)).toBeCloseTo(fraction, 3)
  })

  test.each(aligned)('%s, nearly aligned with the Sun and the Earth', (name, planet, jd, angle) => {
    expect(planet.getPhaseAngle(jd)).toBeGreaterThan(0)
    expect(Math.abs(planet.getPhaseAngle(jd) - angle)).toBeLessThan(0.02)
  })
})
