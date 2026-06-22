import { describe, expect, it } from 'vitest';
import { profile } from './profile';

describe('profile data', () => {
  it('uses resume-backed identity and contact details', () => {
    expect(profile.name).toBe('刘旭');
    expect(profile.title).toContain('AI Designer');
    expect(profile.contact.email).toBe('3057344978@qq.com');
    expect(profile.contact.blog).toBe('xuxai.top');
  });

  it('includes the core resume projects and measurable proof points', () => {
    expect(profile.projects).toHaveLength(3);
    expect(profile.stats.map((stat) => stat.value)).toEqual(
      expect.arrayContaining(['11', '87%', '200+', '0.569'])
    );
  });
});
