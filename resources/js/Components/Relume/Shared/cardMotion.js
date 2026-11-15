/** Shared entrance motion for project / template cards */
export const cardEase = [0.16, 1, 0.3, 1];

export const cardEnter = {
  initial: { opacity: 0, y: 48, scale: 0.94 },
  visible: { opacity: 1, y: 0, scale: 1 },
  hidden: { opacity: 0, y: 48, scale: 0.94 },
};

export function cardTransition(stagger = 0) {
  return {
    duration: 0.95,
    delay: stagger,
    ease: cardEase,
  };
}

export function mediaTransition(stagger = 0) {
  return {
    duration: 1.25,
    delay: stagger + 0.18,
    ease: cardEase,
  };
}

export function bodyTransition(stagger = 0) {
  return {
    duration: 0.85,
    delay: stagger + 0.28,
    ease: cardEase,
  };
}

export const cardHover = {
  y: -8,
  transition: { duration: 0.55, ease: cardEase },
};
