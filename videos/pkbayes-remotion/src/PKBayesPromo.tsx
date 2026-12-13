import React from "react";
import { AbsoluteFill, interpolate, staticFile, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Scene01Opening } from "./scenes/Scene01Opening";
import { Scene02Vancomycin } from "./scenes/Scene02Vancomycin";
import { Scene03Phenytoin } from "./scenes/Scene03Phenytoin";
import { Scene04Valproate } from "./scenes/Scene04Valproate";
import { Scene05Institutional } from "./scenes/Scene05Institutional";
import { Scene06Closing } from "./scenes/Scene06Closing";

export const PKBayesPromo: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#F4F7FB" }}>
      {/* Subtle Ambient Bed underneath ElevenLabs Chilean Spanish narration */}
      <Audio
        src={staticFile("audio/ambient-bed.mp3")}
        loop
        volume={(f) => {
          const fadeIn = interpolate(f, [0, 1.5 * fps], [0, 0.14], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const fadeOut = interpolate(
            f,
            [durationInFrames - 2.5 * fps, durationInFrames],
            [0.14, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );
          return Math.min(fadeIn, fadeOut);
        }}
      />

      <TransitionSeries>
        <TransitionSeries.Sequence name="01-Apertura" durationInFrames={474}>
          <Scene01Opening />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence name="02-Vancomicina" durationInFrames={457}>
          <Scene02Vancomycin />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence name="03-Fenitoina" durationInFrames={568}>
          <Scene03Phenytoin />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence name="04-Valproico" durationInFrames={419}>
          <Scene04Valproate />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence name="05-Institucional" durationInFrames={390}>
          <Scene05Institutional />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence name="06-Cierre" durationInFrames={402}>
          <Scene06Closing />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
