---
title: Lens Power Mapping
emoji: 🔍
colorFrom: blue
colorTo: gray
sdk: static
app_file: index.html
pinned: false
license: gpl-3.0
short_description: Synthetic Hartmann lens power analysis.
tags:
- optics
- computer-vision
- hartmann
- synthetic-data
---

# Lens Power Mapping / 镜片焦度地形图

A browser-oriented demonstration of the Hartmann spot-displacement and refractive-power estimation workflow from [Lens Template Recognition and Refractive Power Topography / 镜片模板识别与焦度地形图测量](https://github.com/dongtingshuo/lens-template-topography).

This project implements lens-template recognition, center localization, Hartmann spot-displacement measurement, refractive power matrix fitting, and power-topography reporting. The default production workflow uses GPU-backed YOLOv5 segmentation for lens-template recognition, while the lightweight Python/classical workflow is kept as a fallback for GPU-free, weight-free, or demo environments.

## Scope / 使用范围

The intended static demonstration uses synthetic reference and measurement patterns and visualizes local power and displacement. It does not measure physical lenses or assert calibrated clinical accuracy. The reviewed application package must pass validation before publication; this card is prepared in advance, not evidence of a public or working deployment.

镜片模板识别与焦度地形图测量工程，提供镜片区域识别、中心定位、Hartmann 点阵位移测量、屈光度矩阵拟合和焦度地形图输出能力。默认生产链路采用 GPU + YOLOv5 segmentation 完成镜片模板识别，轻量 Python/classical 链路作为无 GPU、无权重或快速演示时的备选。

静态演示计划使用合成的参考与测量光斑点阵，展示局部焦度与位移结果，不等同真实镜片测量或临床精度验证。正式公开须待应用文件验收和部署权限接通。

## License / 许可

The original project is distributed under GPL-3.0-or-later. See the source repository license and the reviewed demo's LICENSE file.
