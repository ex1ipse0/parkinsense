
export enum Screen {
  SIGN_IN = 'sign_in',
  HOME = 'home',
  TRENDS = 'trends',
  CARE = 'care',
  PROFILE = 'profile',
  VOICE_CHECK = 'voice_check',
  MOTOR_CHECK = 'motor_check',
  SECURITY = 'security'
}

export interface TrendData {
  month: string;
  voice: number;
  tremor: number;
}
