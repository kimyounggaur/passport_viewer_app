import React, { useRef, useState } from 'react';
import {
  FileArchive,
  ImagePlus,
  RotateCcw,
  Sun,
  X,
} from 'lucide-react';
import type { PassportData } from '../types/passport';
import { convertImageToBlueHalftone } from '../utils/halftone';

interface PassportEditorModalProps {
  open: boolean;
  data: PassportData;
  shadowsEnabled: boolean;
  onClose: () => void;
  onUpdateData: (next: PassportData) => void;
  onResetData: () => void;
  onToggleShadows: () => void;
  onImportZip: (file: File) => Promise<void>;
}

export const PassportEditorModal: React.FC<PassportEditorModalProps> = ({
  open,
  data,
  shadowsEnabled,
  onClose,
  onUpdateData,
  onResetData,
  onToggleShadows,
  onImportZip,
}) => {
  const [busyAvatar, setBusyAvatar] = useState(false);
  const [busyZip, setBusyZip] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const zipInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const updateField = <K extends keyof PassportData>(
    key: K,
    value: PassportData[K]
  ) => {
    onUpdateData({ ...data, [key]: value });
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusyAvatar(true);
    setStatusMsg(null);
    try {
      const halftoneUrl = await convertImageToBlueHalftone(file);
      updateField('avatarUrl', halftoneUrl);
      setStatusMsg('아바타를 블루 도트 하프톤으로 변환했습니다.');
    } catch {
      setStatusMsg('이미지 변환에 실패했습니다.');
    } finally {
      setBusyAvatar(false);
      e.target.value = '';
    }
  };

  const handleZipUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusyZip(true);
    setStatusMsg(null);
    try {
      await onImportZip(file);
      onClose();
    } catch {
      setStatusMsg('ZIP 파일에서 여권 이미지를 찾지 못했습니다.');
    } finally {
      setBusyZip(false);
      e.target.value = '';
    }
  };

  return (
    <div className="editor-backdrop" onClick={onClose}>
      <div
        className="editor-sheet"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Passport settings and customization"
      >
        <div className="editor-grab-bar" />
        <div className="editor-header">
          <div>
            <h3>Builder Passport 설정</h3>
            <p>여권 데이터를 직접 편집하거나 원본 ZIP을 불러올 수 있습니다.</p>
          </div>
          <button
            type="button"
            className="editor-close-btn"
            onClick={onClose}
            aria-label="Close settings"
          >
            <X size={20} />
          </button>
        </div>

        <div className="editor-scroll">
          {/* Quick Actions */}
          <div className="editor-action-grid">
            <button
              type="button"
              className="editor-action-card"
              onClick={() => zipInputRef.current?.click()}
              disabled={busyZip}
            >
              <FileArchive size={20} />
              <div>
                <strong>{busyZip ? '불러오는 중...' : 'ZIP 원본 뷰어'}</strong>
                <span>passport.zip 파일 열기</span>
              </div>
            </button>

            <button
              type="button"
              className={`editor-action-card ${shadowsEnabled ? 'is-on' : ''}`}
              onClick={onToggleShadows}
            >
              <Sun size={20} />
              <div>
                <strong>나뭇잎 햇살 그림자</strong>
                <span>{shadowsEnabled ? '켜짐 (자연광)' : '꺼짐 (선명하게)'}</span>
              </div>
            </button>
          </div>

          <input
            ref={zipInputRef}
            type="file"
            accept=".zip,application/zip"
            className="sr-only"
            onChange={handleZipUpload}
          />
          <input
            ref={avatarInputRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={handleAvatarUpload}
          />

          {statusMsg && <div className="editor-status-banner">{statusMsg}</div>}

          {/* Identity Section */}
          <div className="editor-section">
            <div className="editor-section-title">여권 소유자 &amp; 아바타</div>
            <div className="editor-avatar-row">
              <img
                src={data.avatarUrl}
                alt="Avatar preview"
                className="editor-avatar-preview"
              />
              <button
                type="button"
                className="editor-upload-btn"
                onClick={() => avatarInputRef.current?.click()}
                disabled={busyAvatar}
              >
                <ImagePlus size={16} />
                <span>{busyAvatar ? '변환 중...' : '사진 → 블루 도트 아바타'}</span>
              </button>
            </div>

            <div className="editor-field-row">
              <label className="editor-field">
                <span>이름 / 단체명</span>
                <input
                  type="text"
                  value={data.holderName}
                  onChange={(e) => updateField('holderName', e.target.value)}
                />
              </label>
              <label className="editor-field field-narrow">
                <span>MRZ 코드</span>
                <input
                  type="text"
                  maxLength={8}
                  value={data.shortCode}
                  onChange={(e) => updateField('shortCode', e.target.value.toUpperCase())}
                />
              </label>
            </div>
          </div>

          {/* Stats Section */}
          <div className="editor-section">
            <div className="editor-section-title">2026 빌드 통계</div>
            <div className="editor-field-grid-3">
              <label className="editor-field">
                <span>빌드 일수</span>
                <input
                  type="number"
                  min={0}
                  max={366}
                  value={data.daysInBuild}
                  onChange={(e) => updateField('daysInBuild', Number(e.target.value) || 0)}
                />
              </label>
              <label className="editor-field">
                <span>앱 수</span>
                <input
                  type="number"
                  min={0}
                  max={999}
                  value={data.appsBuilt}
                  onChange={(e) => updateField('appsBuilt', Number(e.target.value) || 0)}
                />
              </label>
              <label className="editor-field">
                <span>프롬프트</span>
                <input
                  type="number"
                  min={0}
                  max={99999}
                  value={data.promptsSent}
                  onChange={(e) => updateField('promptsSent', Number(e.target.value) || 0)}
                />
              </label>
            </div>

            <div className="editor-field-grid-3">
              <label className="editor-field">
                <span>에이전트 스텝</span>
                <input
                  type="number"
                  min={0}
                  value={data.totalAgentSteps}
                  onChange={(e) => {
                    const steps = Number(e.target.value) || 0;
                    const meters = Math.round(steps * 0.75);
                    onUpdateData({
                      ...data,
                      totalAgentSteps: steps,
                      footstepMeters: meters,
                    });
                  }}
                />
              </label>
              <label className="editor-field">
                <span>생성 토큰</span>
                <input
                  type="text"
                  value={data.tokensGeneratedLabel}
                  onChange={(e) => updateField('tokensGeneratedLabel', e.target.value)}
                />
              </label>
              <label className="editor-field">
                <span>최장 스트릭</span>
                <input
                  type="number"
                  min={0}
                  max={365}
                  value={data.longestStreakDays}
                  onChange={(e) =>
                    updateField('longestStreakDays', Number(e.target.value) || 0)
                  }
                />
              </label>
            </div>

            <div className="editor-field-row">
              <label className="editor-field">
                <span>피크 요일</span>
                <input
                  type="text"
                  value={data.peakDayOfWeek}
                  onChange={(e) => updateField('peakDayOfWeek', e.target.value)}
                />
              </label>
              <label className="editor-field">
                <span>피크 시간대</span>
                <input
                  type="text"
                  value={data.peakHoursLabel}
                  onChange={(e) => updateField('peakHoursLabel', e.target.value)}
                />
              </label>
            </div>
          </div>

          <button
            type="button"
            className="editor-reset-btn"
            onClick={() => {
              onResetData();
              setStatusMsg('한국생활음악강사협회(GAT) 2026 기본 여권으로 복원했습니다.');
            }}
          >
            <RotateCcw size={15} />
            <span>GAT 2026 기본 데이터로 복원</span>
          </button>
        </div>
      </div>
    </div>
  );
};
