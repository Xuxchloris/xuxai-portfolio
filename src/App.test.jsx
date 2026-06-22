import { act, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('portfolio page', () => {
  it('renders the resume-backed hero and required sections', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /AI Designer/i })).toBeInTheDocument();
    expect(screen.getByText(/南京云问网络技术有限公司/)).toBeInTheDocument();
    expect(screen.getByText(/Hermes Export Skills/)).toBeInTheDocument();
    expect(screen.getByText(/个人优势/)).toBeInTheDocument();
    expect(screen.getAllByText(/3057344978@qq.com/).length).toBeGreaterThan(0);
  });

  it('turns the navigation into a floating glass bar after scrolling', async () => {
    render(<App />);

    const nav = screen.getByRole('banner');
    expect(nav).not.toHaveClass('is-floating');

    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 900, configurable: true });
      window.dispatchEvent(new Event('scroll'));
    });

    await act(async () => {
      await new Promise((resolve) => window.requestAnimationFrame(resolve));
    });

    expect(nav).toHaveClass('is-floating');
  });

  it('adds a terminal background layer below the hero', () => {
    render(<App />);

    expect(screen.getByTestId('terminal-background')).toBeInTheDocument();
  });

  it('uses lightweight loading settings for the hero video', () => {
    render(<App />);

    const video = document.querySelector('.hero-video');
    expect(video).toHaveAttribute('preload', 'metadata');
    expect(video).toHaveAttribute('aria-hidden', 'true');
  });

  it('caps the WebGL background workload', () => {
    render(<App />);

    expect(screen.getByTestId('terminal-background')).toHaveAttribute('data-webgl-performance', 'capped');
  });

  it('includes the cinematic opening animation layer', () => {
    render(<App />);

    expect(screen.getByTestId('opening-animation')).toBeInTheDocument();
    expect(document.querySelectorAll('.opening-panel').length).toBe(2);
  });

  it('marks portfolio sections for scroll-triggered motion', () => {
    render(<App />);

    expect(document.querySelectorAll('[data-motion-section]').length).toBeGreaterThanOrEqual(4);
    expect(document.querySelectorAll('[data-motion-card]').length).toBeGreaterThanOrEqual(8);
    expect(document.querySelectorAll('[data-motion-visual]').length).toBeGreaterThanOrEqual(3);
  });

  it('uses glass styling on selected text panels', () => {
    render(<App />);

    expect(document.querySelectorAll('.border-glow-card').length).toBeGreaterThanOrEqual(8);
    expect(document.querySelectorAll('.glass-panel').length).toBe(0);
    expect(document.querySelector('.project-card.glass-panel')).not.toBeInTheDocument();
    expect(document.querySelector('.contact-inner.glass-panel')).not.toBeInTheDocument();
  });

  it('renders the custom glass cursor layer', () => {
    render(<App />);

    expect(screen.getByTestId('glass-cursor')).toHaveClass('fluid-glass-cursor');
  });

  it('fills project visual panels with project-specific content', () => {
    render(<App />);

    expect(screen.getByText('Motion Data')).toBeInTheDocument();
    expect(screen.getByText('200+')).toBeInTheDocument();
    expect(screen.getByText('RMSLE')).toBeInTheDocument();
  });
});
