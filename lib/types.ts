export type Emotion = "neutral" | "blush" | "angry" | "shy" | "happy" | "sad";

export type Background =
  | "classroom"
  | "school"
  | "cafe"
  | "park"
  | "festival"
  | "library"
  | "rain"
  | "night"
  | "hallway";

export type Speaker = "Aika" | "Ren" | "Narator";

export interface DialogueLine {
  kind: "line";
  who: Speaker;
  emotion: Emotion;
  bg: Background;
  text: string;
}

export interface ChoiceOption {
  text: string;
  affection: number;
  flag?: "cold" | "misunderstand" | "absurd" | "sweet";
}

export interface ChoiceNode {
  kind: "choice";
  prompt?: string;
  options: ChoiceOption[];
}

export type StoryNode = DialogueLine | ChoiceNode;

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  nodes: StoryNode[];
}

export type EndingId =
  | "true"
  | "good"
  | "friendzone"
  | "bad"
  | "lonely"
  | "comedy";

export interface Ending {
  id: EndingId;
  title: string;
  tagline: string;
  bg: Background;
  lines: string[];
}

export interface SaveData {
  chapterIndex: number;
  nodeIndex: number;
  affection: number;
  flags: Record<string, number>;
  cheat: boolean;
  soundOn: boolean;
}
