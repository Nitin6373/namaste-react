

import { sum } from "../components/sum";

test('Sum Func for addition of Two numbers', () => {
  const res = sum(3 , 5)
  expect(res).toBe(8)
})
