'use client';

import React from 'react';
import {
  FileText,
  FileCode,
  Image,
  Layers,
  BookOpen,
  Presentation,
  Table,
  Archive,
  Receipt,
  FileDown,
} from 'lucide-react';
import { getDefaultOcrLanguages } from '@/lib/pdf/processors/ocr';

interface ExportToolOptionsProps {
  toolId: string;
  options: Record<string, any>;
  onChange: (key: string, value: any) => void;
  totalPages?: number;
  locale?: string;
}

export function ExportToolOptions({
  toolId,
  options,
  onChange,
  totalPages = 1,
  locale = 'en',
}: ExportToolOptionsProps) {
  const validLocale = (locale as string) || 'en';
  const isZh = validLocale.toLowerCase().startsWith('zh');
  const isRu = validLocale.toLowerCase().startsWith('ru');
  const isJa = validLocale.toLowerCase().startsWith('ja');

  switch (toolId) {
    case 'pdf-to-markdown': {
      const includePageNumbers = options.includePageNumbers ?? false;
      const preserveLineBreaks = options.preserveLineBreaks ?? true;
      const pageRange = options.pageRange || '';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {isRu ? 'Параметры экспорта Markdown' : isZh ? '导出 Markdown 结构化选项' : 'Markdown Export Options'}
            </label>
            <div className="space-y-2 text-xs">
              <label className="flex items-center justify-between cursor-pointer">
                <span>{isRu ? 'Номера страниц как заголовки' : isZh ? '在各节标注页码来源注释' : 'Include Page Number Headers'}</span>
                <input
                  type="checkbox"
                  checked={includePageNumbers}
                  onChange={(e) => onChange('includePageNumbers', e.target.checked)}
                  className="w-4 h-4 rounded text-primary"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>{isRu ? 'Сохранять исходные переносы строк' : isZh ? '忠实保留原文物理硬换行' : 'Preserve Physical Line Breaks'}</span>
                <input
                  type="checkbox"
                  checked={preserveLineBreaks}
                  onChange={(e) => onChange('preserveLineBreaks', e.target.checked)}
                  className="w-4 h-4 rounded text-primary"
                />
              </label>
            </div>
            <div className="space-y-1.5 pt-2">
              <label className="text-xs text-muted-foreground">{isRu ? 'Диапазон страниц' : isZh ? '导出页码范围 (留空全本)' : 'Page Range'}</label>
              <input
                type="text"
                value={pageRange}
                onChange={(e) => onChange('pageRange', e.target.value)}
                placeholder={isRu ? 'например, 1-5, 8' : isZh ? '例如: 1-5, 8' : 'e.g. 1-5, 8'}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-border bg-background"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-to-json': {
      const includeText = options.includeText ?? true;
      const includeMetadata = options.includeMetadata ?? true;
      const includePageInfo = options.includePageInfo ?? true;
      const includeOutline = options.includeOutline ?? true;
      const prettyPrint = options.prettyPrint ?? true;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {isRu ? 'Поля экспорта JSON' : isZh ? '导出 JSON 字段选择' : 'JSON Export Fields'}
            </label>
            <div className="space-y-2 text-xs">
              {[
                { key: 'includeText', label: isRu ? 'Текстовые блоки страниц' : isZh ? '包含各页完整文本块与坐标' : 'Full Page Text Blocks', val: includeText },
                { key: 'includeMetadata', label: isRu ? 'Метаданные документа' : isZh ? '包含文档基础元数据 (Title/Author)' : 'Document Metadata', val: includeMetadata },
                { key: 'includePageInfo', label: isRu ? 'Размеры и вёрстка страниц' : isZh ? '包含页面尺寸与方向 (Width/Height)' : 'Page Dimensions & Layout', val: includePageInfo },
                { key: 'includeOutline', label: isRu ? 'Оглавление и закладки' : isZh ? '包含大纲层级与目录书签树' : 'Outline & Bookmark Tree', val: includeOutline },
                { key: 'prettyPrint', label: isRu ? 'Форматировать с отступами' : isZh ? '缩进格式化美化输出 (2 空格)' : 'Pretty Print (Indented)', val: prettyPrint },
              ].map((item) => (
                <label key={item.key} className="flex items-center justify-between p-1.5 rounded hover:bg-muted/40 cursor-pointer">
                  <span>{item.label}</span>
                  <input
                    type="checkbox"
                    checked={item.val}
                    onChange={(e) => onChange(item.key, e.target.checked)}
                    className="w-4 h-4 rounded text-primary"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-to-tiff': {
      const colorMode = options.colorMode || 'color';
      const compression = options.compression || 'packbits';
      const dpi = options.dpi ?? 150;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {isRu ? 'Настройки экспорта TIFF' : isZh ? '导出 TIFF 传真/印刷参数' : 'TIFF Export Settings'}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">{isRu ? 'Цветовой режим' : isZh ? '色彩模式' : 'Color Mode'}</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'color', label: isRu ? 'Цветной RGB' : isZh ? '全彩 RGB' : 'RGB Color' },
                  { id: 'grayscale', label: isRu ? 'Оттенки серого' : isZh ? '灰度' : 'Grayscale' },
                  { id: 'mono', label: isRu ? 'Чёрно-белый' : isZh ? '黑白单色' : 'Monochrome' },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onChange('colorMode', c.id)}
                    className={`py-1.5 px-2 text-xs rounded-lg border text-center ${
                      colorMode === c.id
                        ? 'border-primary bg-primary/10 text-primary font-medium'
                        : 'border-border/60 hover:bg-muted/50'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs pt-2">
              <div>
                <label className="text-muted-foreground block mb-1">{isRu ? 'Сжатие' : isZh ? '压缩算法' : 'Compression'}</label>
                <select
                  value={compression}
                  onChange={(e) => onChange('compression', e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value="packbits">{isRu ? 'PackBits (совместимое)' : isZh ? 'PackBits (兼容性佳)' : 'PackBits (Compatible)'}</option>
                  <option value="lzw">{isRu ? 'LZW (без потерь)' : isZh ? 'LZW (无损高压)' : 'LZW (Lossless)'}</option>
                  <option value="none">{isRu ? 'Без сжатия (RAW)' : isZh ? '无压缩 (RAW)' : 'No Compression (RAW)'}</option>
                </select>
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{isRu ? 'Разрешение' : isZh ? '图像解析度 (DPI)' : 'Resolution'}</label>
                <select
                  value={dpi}
                  onChange={(e) => onChange('dpi', parseInt(e.target.value) || 150)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value={96}>{isRu ? '96 DPI (экран)' : isZh ? '96 DPI (屏幕)' : '96 DPI (Screen)'}</option>
                  <option value={150}>{isRu ? '150 DPI (обычное)' : isZh ? '150 DPI (普通)' : '150 DPI (Normal)'}</option>
                  <option value={300}>{isRu ? '300 DPI (высокое)' : isZh ? '300 DPI (高清)' : '300 DPI (High-res)'}</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-to-svg': {
      const scale = options.scale ?? 2;
      const pageRange = options.pageRange || '';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {isRu ? 'Параметры векторного SVG' : isZh ? '导出矢量 SVG 选项' : 'Vector SVG Options'}
            </label>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span>{isRu ? 'Масштаб' : isZh ? '矢量渲染缩放倍率' : 'Scale Factor'}</span>
                <span className="font-semibold text-primary">{scale}x</span>
              </div>
              <input
                type="range"
                min="1"
                max="3"
                step="0.5"
                value={scale}
                onChange={(e) => onChange('scale', parseFloat(e.target.value))}
                className="w-full accent-primary"
              />
            </div>
            <div className="space-y-1.5 pt-2">
              <label className="text-xs text-muted-foreground">{isRu ? 'Диапазон страниц' : isZh ? '页码范围 (留空全本)' : 'Page Range'}</label>
              <input
                type="text"
                value={pageRange}
                onChange={(e) => onChange('pageRange', e.target.value)}
                placeholder="1-5"
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-border bg-background"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-to-cbz': {
      const title = options.title || '';
      const series = options.series || '';
      const format = options.format || 'jpg';
      const quality = options.quality ?? 0.85;
      const manga = options.manga || 'No';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {isRu ? 'Архив комикса CBZ' : isZh ? '导出漫画电子书 (CBZ)' : 'CBZ Comic Archive'}
            </label>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">{isRu ? 'Название' : isZh ? '漫画作品名' : 'Title'}</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => onChange('title', e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{isRu ? 'Серия' : isZh ? '系列/卷号' : 'Series'}</label>
                <input
                  type="text"
                  value={series}
                  onChange={(e) => onChange('series', e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              <div>
                <label className="text-muted-foreground block mb-1">{isRu ? 'Формат изображений' : isZh ? '内嵌图片格式' : 'Image Format'}</label>
                <select
                  value={format}
                  onChange={(e) => onChange('format', e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value="jpg">{isRu ? 'JPG (стандарт)' : isZh ? 'JPG (高兼容)' : 'JPG (Standard)'}</option>
                  <option value="webp">{isRu ? 'WebP (компактный)' : isZh ? 'WebP (超轻量)' : 'WebP (Compact)'}</option>
                  <option value="png">{isRu ? 'PNG (без потерь)' : isZh ? 'PNG (无损)' : 'PNG (Lossless)'}</option>
                </select>
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{isRu ? 'Направление чтения манги' : isZh ? '日漫翻页方向' : 'Manga Reading Flow'}</label>
                <select
                  value={manga}
                  onChange={(e) => onChange('manga', e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value="No">{isRu ? 'Слева направо' : isZh ? '从左到右 (常规)' : 'Left to Right'}</option>
                  <option value="Yes">{isRu ? 'Справа налево (манга)' : isZh ? '从右向左 (日漫标准)' : 'Right to Left (Manga)'}</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-to-pptx': {
      const dpi = options.dpi ?? 150;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {isRu ? 'Настройки конвертации в PPTX' : isZh ? '转换为 PowerPoint (PPTX) 参数' : 'PPTX Conversion Settings'}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">{isRu ? 'Разрешение слайдов (DPI)' : isZh ? '幻灯片底图清晰度 (DPI)' : 'Slide Resolution (DPI)'}</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 96, label: '96 DPI', desc: isRu ? 'Компактное' : isZh ? '小体积' : 'Compact' },
                  { id: 150, label: '150 DPI', desc: isRu ? 'Стандартное' : isZh ? '推荐标准' : 'Standard' },
                  { id: 300, label: '300 DPI', desc: isRu ? 'Ultra HD' : isZh ? '高清演讲' : 'Ultra HD' },
                ].map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => onChange('dpi', d.id)}
                    className={`flex flex-col items-center py-2 px-1 text-xs rounded-lg border ${
                      dpi === d.id
                        ? 'border-primary bg-primary/10 text-primary font-medium'
                        : 'border-border/60 hover:bg-muted/50'
                    }`}
                  >
                    <span>{d.label}</span>
                    <span className="text-[10px] text-muted-foreground">{d.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'extract-images': {
      const minWidth = options.minWidth ?? 100;
      const minHeight = options.minHeight ?? 100;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {isRu ? 'Фильтр извлечения изображений' : isZh ? '图片提取过滤规则' : 'Image Extraction Filter'}
            </label>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">{isRu ? 'Мин. ширина (px)' : isZh ? '最小宽度 (px)' : 'Min Width (px)'}</label>
                <input
                  type="number"
                  min="0"
                  max="1000"
                  value={minWidth}
                  onChange={(e) => onChange('minWidth', parseInt(e.target.value) || 0)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{isRu ? 'Мин. высота (px)' : isZh ? '最小高度 (px)' : 'Min Height (px)'}</label>
                <input
                  type="number"
                  min="0"
                  max="1000"
                  value={minHeight}
                  onChange={(e) => onChange('minHeight', parseInt(e.target.value) || 0)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
            </div>
            <p className="text-[11px] text-muted-foreground">
              {isRu ? 'Отбрасывает мелкие иконки и декоративные фрагменты.' : isZh ? '自动过滤网页图标、小点或装饰性微小底图。' : 'Filters out tiny icons and decorative fragments.'}
            </p>
          </div>
        </div>
      );
    }

    case 'extract-tables': {
      const format = options.format || 'xlsx';
      const minColumns = options.minColumns ?? 2;
      const minRows = options.minRows ?? 2;
      const includePageNumbers = options.includePageNumbers ?? true;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {isRu ? 'Настройки извлечения таблиц' : isZh ? '表格提取参数' : 'Table Extraction Settings'}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">{isRu ? 'Формат экспорта' : isZh ? '导出表格格式' : 'Export Format'}</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'xlsx', label: isRu ? 'Excel (.xlsx)' : isZh ? 'Excel 工作簿 (.xlsx)' : 'Excel (.xlsx)' },
                  { id: 'csv', label: isRu ? 'Стандартный CSV' : isZh ? '通用 CSV 逗号分隔' : 'Standard CSV' },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onChange('format', f.id)}
                    className={`py-1.5 px-2 text-xs rounded-lg border text-center ${
                      format === f.id
                        ? 'border-primary bg-primary/10 text-primary font-medium'
                        : 'border-border/60 hover:bg-muted/50'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              <div>
                <label className="text-muted-foreground block mb-1">{isRu ? 'Мин. колонок' : isZh ? '最小列数' : 'Min Columns'}</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={minColumns}
                  onChange={(e) => onChange('minColumns', parseInt(e.target.value) || 2)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{isRu ? 'Мин. рядов' : isZh ? '最小行数' : 'Min Rows'}</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={minRows}
                  onChange={(e) => onChange('minRows', parseInt(e.target.value) || 2)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'annotation-exporter': {
      const format = options.format || 'markdown';
      const incHighlights = options.incHighlights ?? true;
      const incNotes = options.incNotes ?? true;
      const incUnderlines = options.incUnderlines ?? true;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {isRu ? 'Экспорт аннотаций' : isZh ? '批注与笔记导出选项' : 'Annotation Exporter'}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">{isRu ? 'Формат отчёта' : isZh ? '导出报告格式' : 'Report Format'}</label>
              <div className="grid grid-cols-3 gap-2">
                {['markdown', 'json', 'txt'].map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => onChange('format', fmt)}
                    className={`py-1 px-2 text-xs rounded-lg border text-center uppercase ${
                      format === fmt
                        ? 'border-primary bg-primary/10 text-primary font-medium'
                        : 'border-border/60 hover:bg-muted/50'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2 pt-2 text-xs">
              <label className="flex items-center justify-between cursor-pointer">
                <span>{isRu ? 'Включить выделения' : isZh ? '包含高亮选中文本' : 'Include Highlights'}</span>
                <input
                  type="checkbox"
                  checked={incHighlights}
                  onChange={(e) => onChange('incHighlights', e.target.checked)}
                  className="w-4 h-4 rounded text-primary"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>{isRu ? 'Включить заметки' : isZh ? '包含便签注释与留言' : 'Include Sticky Notes'}</span>
                <input
                  type="checkbox"
                  checked={incNotes}
                  onChange={(e) => onChange('incNotes', e.target.checked)}
                  className="w-4 h-4 rounded text-primary"
                />
              </label>
            </div>
          </div>
        </div>
      );
    }

    case 'global-invoice-parser': {
      const targetCurrency = options.targetCurrency || 'USD';
      const customRate = options.customRate ?? 1.0;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {isRu ? 'Разбор счёта' : isZh ? '全球发票智能解析与汇率转换' : 'Invoice Parser'}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">{isRu ? 'Целевая валюта' : isZh ? '统一结算目标币种' : 'Target Currency'}</label>
              <select
                value={targetCurrency}
                onChange={(e) => onChange('targetCurrency', e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-border bg-background"
              >
                <option value="CNY">{isRu ? 'Китайский юань (CNY ¥)' : isZh ? '人民币 (CNY ¥)' : 'Chinese Yuan (CNY ¥)'}</option>
                <option value="USD">{isRu ? 'Доллар США (USD $)' : isZh ? '美元 (USD $)' : 'US Dollar (USD $)'}</option>
                <option value="EUR">{isRu ? 'Евро (EUR €)' : isZh ? '欧元 (EUR €)' : 'Euro (EUR €)'}</option>
                <option value="GBP">{isRu ? 'Фунт стерлингов (GBP £)' : isZh ? '英镑 (GBP £)' : 'British Pound (GBP £)'}</option>
                <option value="JPY">{isRu ? 'Японская иена (JPY ¥)' : isZh ? '日元 (JPY ¥)' : 'Japanese Yen (JPY ¥)'}</option>
              </select>
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-to-slide': {
      const themeColor = options.themeColor || '#6366f1';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {isRu ? 'Веб-презентация слайдов' : isZh ? '网页全屏幻灯片放映模式' : 'Web Slide Show Presentation'}
            </label>
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">{isRu ? 'Акцентный цвет темы' : isZh ? '演讲台主题配色' : 'Theme Accent Color'}</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={themeColor}
                  onChange={(e) => onChange('themeColor', e.target.value)}
                  className="w-7 h-7 rounded border border-border cursor-pointer p-0.5"
                />
                <span className="font-mono text-muted-foreground">{themeColor}</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-to-zip': {
      const compressionLevel = options.compressionLevel ?? 6;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {isRu ? 'Сжатие ZIP' : isZh ? '打包为 ZIP 归档' : 'ZIP Compression'}
            </label>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span>{isRu ? 'Уровень сжатия' : isZh ? '压缩等级' : 'Compression Level'}</span>
                <span className="font-semibold text-primary">{compressionLevel}</span>
              </div>
              <input
                type="range"
                min="1"
                max="9"
                value={compressionLevel}
                onChange={(e) => onChange('compressionLevel', parseInt(e.target.value) || 6)}
                className="w-full accent-primary"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'ocr-pdf': {
      const language = options.language || getDefaultOcrLanguages(validLocale).join('+');
      const outputFormat = options.outputFormat || 'searchable-pdf';
      const pageScope = options.pageScope || 'all';
      const customPages = options.customPages || '';
      const deskew = options.deskew ?? true;
      const preserveLayout = options.preserveLayout ?? true;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {isRu ? 'OCR — оптическое распознавание символов' : isZh ? 'OCR 光学字符识别参数' : 'OCR Optical Character Recognition'}
            </label>

            {/* OCR Language */}
            <div className="space-y-1.5">
              <label className="text-xs text-foreground font-medium">{isRu ? 'Основной язык' : isZh ? '主要识别语言' : 'Primary Language'}</label>
              <select
                value={language}
                onChange={(e) => onChange('language', e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-border bg-background"
              >
                <option value="rus+eng">Русский + English</option>
                <option value="rus">Русский</option>
                <option value="chi_sim+eng">{isRu ? 'Китайский упрощённый + английский' : isZh ? '简体中文 + 英文 (推荐)' : 'Simplified Chinese + English'}</option>
                <option value="eng">{isRu ? 'Только английский' : isZh ? '英语 (English)' : isJa ? '英語のみ' : 'English Only'}</option>
                <option value="chi_tra+eng">{isRu ? 'Китайский традиционный + английский' : isZh ? '繁体中文 + 英文' : 'Traditional Chinese + English'}</option>
                <option value="jpn+eng">{isRu ? 'Японский (горизонтальный) + английский' : isZh ? '日语横排 + 英文 (日本語)' : isJa ? '日本語（横書き）＋英語' : 'Japanese (Horizontal) + English'}</option>
                <option value="jpn_vert">{isRu ? 'Японский (вертикальный)' : isZh ? '日语竖排 (日本語縦書き)' : isJa ? '日本語（縦書き）' : 'Japanese (Vertical)'}</option>
                <option value="jpn+jpn_vert">{isRu ? 'Японский (горизонтальный + вертикальный)' : isZh ? '日语横排 + 竖排混合' : isJa ? '日本語（横書き・縦書き混在）' : 'Japanese (Horizontal + Vertical)'}</option>
                <option value="kor+eng">{isRu ? 'Корейский + английский' : isZh ? '韩语 + 英文 (한국어)' : 'Korean + English'}</option>
                <option value="fra">{isRu ? 'Французский' : isZh ? '法语 (Français)' : 'French'}</option>
                <option value="deu">{isRu ? 'Немецкий' : isZh ? '德语 (Deutsch)' : 'German'}</option>
                <option value="spa">{isRu ? 'Испанский' : isZh ? '西班牙语 (Español)' : 'Spanish'}</option>
                <option value="por">{isRu ? 'Португальский' : isZh ? '葡萄牙语 (Português)' : 'Portuguese'}</option>
                <option value="ara">{isRu ? 'Арабский' : isZh ? '阿拉伯语 (العربية)' : 'Arabic'}</option>
              </select>
            </div>

            {/* Output format */}
            <div className="space-y-1.5 pt-1">
              <label className="text-xs text-foreground font-medium">{isRu ? 'Формат результата' : isZh ? '输出成果类型' : 'Output Format'}</label>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {[
                  { id: 'searchable-pdf', label: isRu ? 'PDF с поиском' : isZh ? '双层可搜索 PDF' : 'Searchable PDF' },
                  { id: 'text', label: isRu ? 'Обычный текст (.txt)' : isZh ? '纯文本 TXT' : 'Plain Text (.txt)' },
                  { id: 'docx', label: isRu ? 'Word (.docx)' : isZh ? 'Word 文档 (.docx)' : 'Word (.docx)' },
                  { id: 'json', label: isRu ? 'Данные JSON' : isZh ? '坐标 JSON 数据' : 'JSON Data' },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onChange('outputFormat', f.id)}
                    className={`py-1.5 px-2 rounded-lg border text-center font-medium transition-all ${
                      outputFormat === f.id
                        ? 'border-primary bg-primary/10 text-primary font-bold'
                        : 'border-border text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Page scope */}
            <div className="space-y-1.5 pt-1">
              <label className="text-xs text-foreground font-medium">{isRu ? 'Диапазон страниц' : isZh ? '识别页面范围' : 'Page Range'}</label>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {[
                  { id: 'all', label: isRu ? 'Все страницы' : isZh ? '全部页面' : 'All Pages' },
                  { id: 'custom', label: isRu ? 'Свой диапазон' : isZh ? '指定区间' : 'Custom Range' },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onChange('pageScope', s.id)}
                    className={`py-1.5 px-2 rounded-lg border text-center font-medium transition-all ${
                      pageScope === s.id
                        ? 'border-primary bg-primary/10 text-primary font-bold'
                        : 'border-border text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              {pageScope === 'custom' && (
                <div className="pt-1">
                  <input
                    type="text"
                    value={customPages}
                    onChange={(e) => onChange('customPages', e.target.value)}
                    placeholder={isRu ? 'например, 1-5, 8' : isZh ? '如 1-5, 8' : 'e.g. 1-5, 8'}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-border bg-background"
                  />
                </div>
              )}
            </div>

            {/* Enhancements */}
            <div className="space-y-2 text-xs pt-1">
              <label className="flex items-center justify-between p-2 rounded-lg border border-border/50 hover:bg-muted/40 cursor-pointer">
                <span>{isRu ? 'Автовыравнивание и шумоподавление' : isZh ? '图像自动倾斜校正与降噪' : 'Auto-Deskew & Denoise'}</span>
                <input
                  type="checkbox"
                  checked={deskew}
                  onChange={(e) => onChange('deskew', e.target.checked)}
                  className="rounded text-primary accent-primary"
                />
              </label>
              <label className="flex items-center justify-between p-2 rounded-lg border border-border/50 hover:bg-muted/40 cursor-pointer">
                <span>{isRu ? 'Сохранять многоколоночную вёрстку' : isZh ? '保持原始多栏段落排版版式' : 'Preserve Multi-Column Layout'}</span>
                <input
                  type="checkbox"
                  checked={preserveLayout}
                  onChange={(e) => onChange('preserveLayout', e.target.checked)}
                  className="rounded text-primary accent-primary"
                />
              </label>
            </div>
          </div>
        </div>
      );
    }

    case 'extract-attachments': {
      const scope = options.scope || 'all';
      const format = options.format || 'zip';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {isRu ? 'Настройки извлечения вложений' : isZh ? '提取内嵌附件参数' : 'Extract Attachments Settings'}
            </label>
            <div className="space-y-2 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">{isRu ? 'Что извлекать' : isZh ? '附件提取范围' : 'Extraction Scope'}</label>
                <select
                  value={scope}
                  onChange={(e) => onChange('scope', e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value="all">{isRu ? 'Все встроенные вложения' : isZh ? '提取全部内嵌附件' : 'All Embedded Attachments'}</option>
                  <option value="doc-only">{isRu ? 'Файлы уровня документа' : isZh ? '仅文档级附件' : 'Document-Level Files'}</option>
                  <option value="annot-only">{isRu ? 'Вложения в аннотациях страниц' : isZh ? '仅页面批注附件' : 'Page Annotation Attachments'}</option>
                </select>
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{isRu ? 'Формат экспорта' : isZh ? '导出打包格式' : 'Export Format'}</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'zip', label: isRu ? 'ZIP-архив (.zip)' : isZh ? 'ZIP 压缩包 (.zip)' : 'ZIP Archive (.zip)' },
                    { id: 'manifest', label: isRu ? 'Список (.json)' : isZh ? '附件清单 (.json)' : 'Manifest (.json)' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => onChange('format', f.id)}
                      className={`py-1.5 px-2 rounded-lg border text-center font-medium transition-all ${
                        format === f.id
                          ? 'border-primary bg-primary/10 text-primary font-bold'
                          : 'border-border text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'view-metadata': {
      const exportFormat = options.exportFormat || 'json';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {isRu ? 'Метаданные и свойства документа' : isZh ? 'PDF 元数据与文档信息' : 'Document Metadata & Properties'}
            </label>
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-lg bg-muted/40 border border-border/50 space-y-1.5 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{isRu ? 'Страниц:' : isZh ? '总页数:' : 'Pages:'}</span>
                  <span className="font-semibold text-foreground">{totalPages} {isRu ? 'стр.' : isZh ? '页' : 'pages'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{isRu ? 'Шифрование:' : isZh ? '安全加密状态:' : 'Encryption:'}</span>
                  <span className="font-semibold text-foreground">{isRu ? 'Нет / обычное' : isZh ? '未加密 / 正常' : 'None / Normal'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{isRu ? 'Быстрый веб-просмотр:' : isZh ? '快速 Web 查看 (线性化):' : 'Fast Web View:'}</span>
                  <span className="font-semibold text-foreground">{isRu ? 'Поддерживается' : isZh ? '已优化' : 'Supported'}</span>
                </div>
              </div>

              <div>
                <label className="text-muted-foreground block mb-1">{isRu ? 'Формат отчёта' : isZh ? '导出报告格式' : 'Export Report Format'}</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'json', label: 'JSON' },
                    { id: 'txt', label: isRu ? 'Обычный текст' : isZh ? '纯文本 TXT' : 'Plain Text' },
                  ].map((ef) => (
                    <button
                      key={ef.id}
                      type="button"
                      onClick={() => onChange('exportFormat', ef.id)}
                      className={`py-1.5 px-2 rounded-lg border text-center font-medium transition-all ${
                        exportFormat === ef.id
                          ? 'border-primary bg-primary/10 text-primary font-bold'
                          : 'border-border text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      {ef.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}
