'use client';

import React from 'react';
import { Cube, FaceBack, FaceBottom, FaceFront, FaceLeft, FaceRight, FaceTop, Wrapper } from './cubeMenu.styles';

interface CubeFaces {
  front?: React.ReactNode;
  back?: React.ReactNode;
  right?: React.ReactNode;
  left?: React.ReactNode;
  top?: React.ReactNode;
  bottom?: React.ReactNode;
}

interface CubeElementProps {
  faces?: CubeFaces;
  rotateY?: string;
  rotateX?: string;
  hideText?: boolean;
  isSelected?: boolean;
  wrapperRef?: React.RefObject<HTMLDivElement | null>;
  scaleCube?: number;
  automated?: boolean;
  size?: 'large' | 'small';
}

export default function CubeElement({
  faces,
  rotateY,
  rotateX,
  hideText,
  isSelected,
  wrapperRef,
  scaleCube,
  automated,
  size = 'large',
}: CubeElementProps) {
  const sizeStr = size === 'small' ? 'small' : 'large';
  return (
    <Wrapper $size={sizeStr} $isSelected={isSelected} $automated={automated} $scaleCube={scaleCube} ref={wrapperRef}>
      <Cube
        $size={sizeStr}
        $automated={automated}
        $isSelected={isSelected}
        style={{
          transform:
            !isSelected
              ? `translateZ(-250px) rotateY(${rotateX}) rotateX(${rotateY})`
              : undefined,
          transition:
            automated
              ? 'none'
              : rotateY === '0' && rotateX === '0'
              ? 'all 1s ease'
              : 'inherit',
        }}
      >
        <FaceFront $size={sizeStr} $automated={automated} $darkColor={hideText}>
          {faces?.front}
        </FaceFront>
        <FaceBack $size={sizeStr} $automated={automated}>
          <div />
        </FaceBack>
        <FaceRight $size={sizeStr} $automated={automated}>
          {faces?.right}
        </FaceRight>
        <FaceLeft $size={sizeStr} $automated={automated}>
          {faces?.left}
        </FaceLeft>
        <FaceTop $size={sizeStr} $automated={automated}>
          {faces?.top}
        </FaceTop>
        <FaceBottom $size={sizeStr} $automated={automated}>
          {faces?.bottom}
        </FaceBottom>
      </Cube>
    </Wrapper>
  );
}
