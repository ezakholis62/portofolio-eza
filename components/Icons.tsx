/**
 * Ikon dari Tabler Icons (@tabler/icons-react).
 * Satu pintu export supaya komponen lain tidak perlu diubah saat ganti set ikon.
 */
import type { ComponentProps, ComponentType } from 'react';
import {
  IconArrowRight as TablerArrowRight,
  IconArrowUp as TablerArrowUp,
  IconArrowUpRight as TablerArrowUpRight,
  IconBrandGithub as TablerGithub,
  IconBrandInstagram as TablerInstagram,
  IconCheck as TablerCheck,
  IconCode as TablerCode,
  IconCopy as TablerCopy,
  IconDeviceGamepad2 as TablerGamepad,
  IconDownload as TablerDownload,
  IconPhoto as TablerPhoto,
  IconZoomIn as TablerZoomIn,
  IconLayoutDashboard as TablerLayout,
  IconMail as TablerMail,
  IconMenu2 as TablerMenu,
  IconMoon as TablerMoon,
  IconSearch as TablerSearch,
  IconSend as TablerSend,
  IconSun as TablerSun,
  IconTarget as TablerTarget,
  IconX as TablerClose,
} from '@tabler/icons-react';

type IconProps = ComponentProps<typeof TablerSearch>;

const BASE: IconProps = { size: 18, stroke: 1.7 };

function withDefaults(Icon: ComponentType<IconProps>) {
  return function ThemedIcon(props: IconProps) {
    return <Icon {...BASE} {...props} />;
  };
}

export const IconSearch = withDefaults(TablerSearch);
export const IconSun = withDefaults(TablerSun);
export const IconMoon = withDefaults(TablerMoon);
export const IconMenu = withDefaults(TablerMenu);
export const IconClose = withDefaults(TablerClose);
export const IconArrowUpRight = withDefaults(TablerArrowUpRight);
export const IconArrowRight = withDefaults(TablerArrowRight);
export const IconArrowUp = withDefaults(TablerArrowUp);
export const IconMail = withDefaults(TablerMail);
export const IconGithub = withDefaults(TablerGithub);
export const IconInstagram = withDefaults(TablerInstagram);
export const IconScratch = withDefaults(TablerGamepad);
export const IconDownload = withDefaults(TablerDownload);
export const IconImage = withDefaults(TablerPhoto);
export const IconZoomIn = withDefaults(TablerZoomIn);
export const IconCopy = withDefaults(TablerCopy);
export const IconCheck = withDefaults(TablerCheck);
export const IconCode = withDefaults(TablerCode);
export const IconLayout = withDefaults(TablerLayout);
export const IconTarget = withDefaults(TablerTarget);
export const IconSend = withDefaults(TablerSend);
