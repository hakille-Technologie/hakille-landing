import { useState, useEffect } from 'react';

interface PasswordStrength {
  score: number;
  feedback: string;
  color: string;
}

export function usePasswordStrength(password: string): PasswordStrength {
  const [strength, setStrength] = useState<PasswordStrength>({
    score: 0,
    feedback: '',
    color: 'bg-gray-200'
  });

  useEffect(() => {
    const calculateStrength = () => {
      let score = 0;
      let feedback = '';

      if (password.length >= 8) score += 1;
      if (password.match(/[A-Z]/)) score += 1;
      if (password.match(/[a-z]/)) score += 1;
      if (password.match(/[0-9]/)) score += 1;
      if (password.match(/[^A-Za-z0-9]/)) score += 1;

      switch (score) {
        case 0:
          feedback = 'Very weak';
          return { score, feedback, color: 'bg-gray-200' };
        case 1:
          feedback = 'Weak';
          return { score, feedback, color: 'bg-red-500' };
        case 2:
          feedback = 'Fair';
          return { score, feedback, color: 'bg-orange-500' };
        case 3:
          feedback = 'Good';
          return { score, feedback, color: 'bg-yellow-500' };
        case 4:
          feedback = 'Strong';
          return { score, feedback, color: 'bg-green-500' };
        case 5:
          feedback = 'Very strong';
          return { score, feedback, color: 'bg-green-600' };
        default:
          return { score: 0, feedback: '', color: 'bg-gray-200' };
      }
    };

    setStrength(calculateStrength());
  }, [password]);

  return strength;
}