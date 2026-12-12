// 261212_1640 LAUDE: 말 숫자 고르기(JJDD). 하도(河圖)의 수 나누기로 말 네 개에 숫자를 붙인다.
//   생수(生數) 1~5 / 성수(成數) 6~10, 천수(天數) 홀수 / 지수(地數) 짝수.
//   말은 네 개라 가운데 수 5·10은 쓰지 않는다: 생수 1234 · 성수 6789, 천수 1379 · 지수 2468.
//   "team"은 예전처럼 팀 번호(1·2)만 보인다.
export const NUMBER_SETS = {
  team: { label: "팀 번호", names: ["1팀", "2팀"], nums: null },
  sx: { label: "생수 · 성수", names: ["생수", "성수"], nums: [[1, 2, 3, 4], [6, 7, 8, 9]] },
  tj: { label: "천수 · 지수", names: ["천수", "지수"], nums: [[1, 3, 7, 9], [2, 4, 6, 8]] },
};
export const setOf = (key) => NUMBER_SETS[key] || NUMBER_SETS.team;

// 말 하나의 표시: 숫자 모드면 그 말의 수, 아니면 팀 번호
export const pieceLabel = (key, team, n) => { const s = setOf(key).nums; return String(s ? s[team][n] : team + 1); };

// 업힌 말 무리의 표시(판 위 말 안의 글자): 숫자 모드면 작은 수부터 이어 붙인다
export function stackLabel(key, team, members) {
  const s = setOf(key).nums;
  if (!s) return String(team + 1);
  return members.map((n) => s[team][n]).sort((a, b) => a - b).join("");
}

// 읽기·기록용: "1·3번 말" / 팀 번호 모드는 ""
export function membersText(key, team, members) {
  const s = setOf(key).nums;
  if (!s) return "";
  return members.map((n) => s[team][n]).sort((a, b) => a - b).join("·");
}
