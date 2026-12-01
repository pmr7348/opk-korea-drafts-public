@echo off
chcp 65001 >nul
cd /d "%~dp0"
title OPK 10-28 - Claude
claude "HANDOFF.md 맨 위 2026-10-28 버전 구간을 읽고 현재 상태를 파악해줘. 답변은 한국어로. 파악만 하고 다음 지시를 기다려줘."
