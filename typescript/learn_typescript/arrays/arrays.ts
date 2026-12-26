export function averageScore(ratings: number[]) {
  if (ratings.length > 0) {
    let total = 0;
    let count = 0;
    for (let rating of ratings) {
      total += rating;
      count += 1;
    }
    return total / count;
  }
  return 0;
}
