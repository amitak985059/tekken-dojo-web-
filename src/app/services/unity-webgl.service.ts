import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../../environments/environment';
import { UnityInstance } from '../models/game.model';

export interface UnityLoadState {
  status: 'idle' | 'loading' | 'ready' | 'missing' | 'error';
  progress: number;
  errorMessage?: string;
}

@Injectable({ providedIn: 'root' })
export class UnityWebglService {
  private instance: UnityInstance | null = null;
  private loaderScriptLoaded = false;

  readonly state$ = new BehaviorSubject<UnityLoadState>({
    status: 'idle',
    progress: 0
  });

  async mount(canvas: HTMLCanvasElement): Promise<void> {
    if (this.instance) {
      await this.unmount();
    }

    const base = environment.unityBuildUrl;
    const name = environment.unityProductName;
    const loaderUrl = `${base}/${name}.loader.js`;

    this.state$.next({ status: 'loading', progress: 0.05 });

    try {
      await this.ensureLoaderScript(loaderUrl);

      if (typeof window.createUnityInstance !== 'function') {
        throw new Error('Unity loader loaded, but createUnityInstance was not found.');
      }

      const config = {
        dataUrl: `${base}/${name}.data`,
        frameworkUrl: `${base}/${name}.framework.js`,
        codeUrl: `${base}/${name}.wasm`,
        streamingAssetsUrl: 'assets/unity/StreamingAssets',
        companyName: 'DojoStudio',
        productName: 'Tekken Dojo 3D',
        productVersion: '1.0'
      };

      this.instance = await window.createUnityInstance(canvas, config, (progress) => {
        this.state$.next({ status: 'loading', progress });
      });

      this.state$.next({ status: 'ready', progress: 1 });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const isMissing = msg.includes('Failed to load Unity loader');
      this.state$.next({
        status: isMissing ? 'missing' : 'error',
        progress: 0,
        errorMessage: msg
      });
    }
  }

  enterFullscreen(): void {
    this.instance?.SetFullscreen(1);
  }

  async unmount(): Promise<void> {
    if (!this.instance) return;
    try {
      await this.instance.Quit();
    } catch {
      // ignore teardown errors
    } finally {
      this.instance = null;
      this.state$.next({ status: 'idle', progress: 0 });
    }
  }

  private ensureLoaderScript(src: string): Promise<void> {
    if (this.loaderScriptLoaded && typeof window.createUnityInstance === 'function') {
      return Promise.resolve();
    }
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[data-unity-loader="true"]`);
      if (existing) existing.remove();

      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.dataset['unityLoader'] = 'true';
      script.onload = () => {
        this.loaderScriptLoaded = true;
        resolve();
      };
      script.onerror = () => reject(new Error(`Failed to load Unity loader at ${src}`));
      document.body.appendChild(script);
    });
  }
}
