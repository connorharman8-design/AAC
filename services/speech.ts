import * as Speech from 'expo-speech';
import { AppSettings } from '../data/types';

let currentSettings: Pick<AppSettings, 'speechRate' | 'speechPitch' | 'speechVolume'> = {
  speechRate: 0.9,
  speechPitch: 1.0,
  speechVolume: 1.0,
};

export function updateSpeechSettings(
  settings: Pick<AppSettings, 'speechRate' | 'speechPitch' | 'speechVolume'>
): void {
  currentSettings = { ...settings };
}

export async function speakWord(word: string): Promise<void> {
  if (!word || word.trim() === '') return;

  try {
    Speech.stop();
    Speech.speak(word, {
      rate: currentSettings.speechRate,
      pitch: currentSettings.speechPitch,
      volume: currentSettings.speechVolume,
    });
  } catch (error) {
    console.warn('Speech error:', error);
  }
}

export async function speakSentence(sentence: string): Promise<void> {
  if (!sentence || sentence.trim() === '') return;

  try {
    Speech.stop();
    Speech.speak(sentence, {
      rate: currentSettings.speechRate,
      pitch: currentSettings.speechPitch,
      volume: currentSettings.speechVolume,
    });
  } catch (error) {
    console.warn('Speech error:', error);
  }
}

export async function speakLetter(letter: string): Promise<void> {
  if (!letter) return;

  try {
    Speech.stop();
    Speech.speak(letter, {
      rate: currentSettings.speechRate * 0.8,
      pitch: currentSettings.speechPitch,
      volume: currentSettings.speechVolume,
    });
  } catch (error) {
    console.warn('Speech error:', error);
  }
}

export function stopSpeech(): void {
  try {
    Speech.stop();
  } catch (error) {
    console.warn('Stop speech error:', error);
  }
}

export async function isSpeaking(): Promise<boolean> {
  try {
    return await Speech.isSpeakingAsync();
  } catch {
    return false;
  }
}
