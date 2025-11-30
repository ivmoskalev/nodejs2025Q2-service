import {
  IsInt,
  IsNotEmpty,
  IsString,
  IsUUID,
  ValidateIf,
} from 'class-validator';

export class UpdateTrackDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @ValidateIf((object, value) => value !== null)
  @IsUUID('4')
  artistId: string | null;

  @ValidateIf((object, value) => value !== null)
  @IsUUID('4')
  albumId: string | null;

  @IsInt()
  @IsNotEmpty()
  duration: number;
}
