import * as strings from '@/constants';
// export type AuthStackParamList = {
//   [strings.login]: undefined;
//   [strings.otp]: { email: string };
// };

export type OnboardingStackParamList = {
  [strings.onboarding_first]: undefined;
  [strings.onboarding_second]: undefined
};

export type AuthStackParamList = {
  [strings.login]: undefined;
  [strings.signup]: undefined;
};

export type AppStackParamList = {
  [strings.dashboard]: undefined;
  [strings.profile]: undefined;
};