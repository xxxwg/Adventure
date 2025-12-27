export interface PetImages {
  front: File | null;
  side: File | null;
  back: File | null;
  scene: File | null;
}

export interface GeneratedResult {
  imageUrl: string;
}

export type UploadType = 'front' | 'side' | 'back' | 'scene';