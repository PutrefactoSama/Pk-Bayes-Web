import React from "react";
import { Composition, Folder } from "remotion";
import { PKBayesPromo } from "./PKBayesPromo";
import { Scene01Opening } from "./scenes/Scene01Opening";
import { Scene02Vancomycin } from "./scenes/Scene02Vancomycin";
import { Scene03Phenytoin } from "./scenes/Scene03Phenytoin";
import { Scene04Valproate } from "./scenes/Scene04Valproate";
import { Scene05Institutional } from "./scenes/Scene05Institutional";
import { Scene06Closing } from "./scenes/Scene06Closing";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PKBayesPromo"
        component={PKBayesPromo}
        durationInFrames={2635}
        fps={30}
        width={1920}
        height={1080}
      />

      <Folder name="Escenas-PK-Bayes">
        <Composition
          id="Scene01Opening"
          component={Scene01Opening}
          durationInFrames={474}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Scene02Vancomycin"
          component={Scene02Vancomycin}
          durationInFrames={457}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Scene03Phenytoin"
          component={Scene03Phenytoin}
          durationInFrames={568}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Scene04Valproate"
          component={Scene04Valproate}
          durationInFrames={419}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Scene05Institutional"
          component={Scene05Institutional}
          durationInFrames={390}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Scene06Closing"
          component={Scene06Closing}
          durationInFrames={402}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>
    </>
  );
};
