import type { Category, Lang } from '../data/strings';
import { supabase } from './supabase';

type GameResult = {
  category: Category;
  language: Lang;
  score: number;
  total: number;
};

// Save one finished game to the game_results table in Supabase.
// user_id is filled in by the database from the logged-in player, and
// Row Level Security only lets players add rows for themselves.
// Returns true when the row was saved.
export async function saveGameResult(result: GameResult): Promise<boolean> {
  try {
    const { error } = await supabase.from('game_results').insert(result);
    if (error) console.warn('Could not save game result:', error.message);
    return !error;
  } catch (e) {
    console.warn('Could not save game result:', e);
    return false;
  }
}
