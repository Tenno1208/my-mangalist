export interface Episode {
  mal_id: number;
  title: string;
  title_japanese?: string | null;
  aired?: string | null;
  score?: number | null;
  filler?: boolean;
  recap?: boolean;
  url?: string;
}

export interface Pagination {
  current_page: number;
  last_visible_page: number;
  has_next_page: boolean;
}
