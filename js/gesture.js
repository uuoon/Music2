export function countExtendedFingers(landmarks) {
  if (!landmarks || landmarks.length < 21) return 0;

  // 엄지를 제외한 4개 손가락 (끝점, 관절 기준점)
  const pairs = [
    [8, 6],   // 검지
    [12, 10], // 중지
    [16, 14], // 약지
    [20, 18], // 새끼
  ];

  let count = 0;
  for (const [tip, pip] of pairs) {
    if (landmarks[tip].y < landmarks[pip].y) {
      count += 1;
    }
  }
  return count;
}
