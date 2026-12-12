"""生成原创三拍子拨弦与低音配乐。运行 python tools/score.py，需 numpy 和 FFmpeg。"""
import subprocess
import wave
from pathlib import Path
from tempfile import TemporaryDirectory

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
BPM = 108
BEAT = 60 / BPM
RATE = 44100
BARS = 48
# D minor, B-flat, G minor, A7. 可编辑和弦与拨弦音型（MIDI 音高）。
CHORDS = [(50, 57, 62, 65), (46, 53, 58, 62), (43, 50, 55, 58), (45, 52, 57, 61)]
MOTIF = [74, 77, 76, 73, 70, 69, 67, 69]

def compose():
    seconds = BARS * BEAT * 3
    mix = np.zeros((int((seconds + 2) * RATE), 2), dtype=np.float32)
    def note(start, midi, length, gain, pan, mode):
        t = np.arange(int(length * RATE)) / RATE
        hz = 440 * 2 ** ((midi - 69) / 12)
        phase = 2 * np.pi * hz * t
        harmonics = (np.sin(phase) + .35*np.sin(2*phase+.14) + .14*np.sin(3*phase+.3) + .07*np.sin(5*phase))
        if mode == 'bow':
            harmonics = np.sin(phase + .24*np.sin(t*2*np.pi*4.2)) + .23*np.sin(2*phase)
            envelope = (1-np.exp(-t*6)) * np.exp(-t*1.6)
        else:
            envelope = (1-np.exp(-t*120))*np.exp(-t*(4.5 if mode=='pluck' else 2.7))
        envelope *= np.minimum(1, np.maximum(0,(length-t)/.09))
        voice = harmonics * envelope * gain
        for delay,level in [(0,1),(.115,.12),(.239,.05)]:
            i = int((start+delay)*RATE)
            n = min(len(t),len(mix)-i)
            if n > 0:
                mix[i:i+n,0] += voice[:n]*np.sqrt(1-pan)*level
                mix[i:i+n,1] += voice[:n]*np.sqrt(pan)*level
    for bar in range(BARS):
        start = bar*BEAT*3
        chord = CHORDS[(bar//2)%4]
        note(start, chord[0]-12, 1.65, .46, .48, 'bass')
        for j,k in enumerate([1,3,2]):
            note(start+(j+.5)*BEAT, chord[k], .75,.20 if j==0 else .13,.29+j*.19,'pluck')
        if (bar%4 in [0,2] or bar>32) and bar<BARS-1:
            note(start+.03, MOTIF[bar%8], 1.45,.19,.58,'bow')
        if bar%8==7:
            note(start+2*BEAT, 81, 1.12,.12,.7,'pluck')
    mix=mix[:int(seconds*RATE)]
    mix[:RATE] *= np.linspace(0,1,RATE)[:,None]
    mix[-2*RATE:] *= np.linspace(1,0,2*RATE)[:,None]
    return (mix/np.max(np.abs(mix))*.65*32767).astype('<i2')
if __name__ == '__main__':
    with TemporaryDirectory() as temp:
        wav=Path(temp)/'score.wav'
        with wave.open(str(wav),'wb') as stream:
            stream.setparams((2,2,RATE,0,'NONE','not compressed'));stream.writeframes(compose().tobytes())
        subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(wav),'-b:a','144k',str(ROOT/'assets/score.mp3')],check=True)
