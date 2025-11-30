import { Artist } from '../../interfaces';

export class ArtistEntity implements Artist {
  id: string;
  name: string;
  grammy: boolean;

  constructor(partial: Partial<Artist>) {
    Object.assign(this, partial);
  }
}
