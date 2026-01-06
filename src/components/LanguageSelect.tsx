'use client';

import { useState } from 'react';
import { IconChevronDown } from '@tabler/icons-react';
import { Group, Image, Menu, UnstyledButton } from '@mantine/core';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import classes from './LanguagePicker.module.css';

import uzbekFlag from '../assets/images/uzbekistan-flag.png';
import russianFlag from '../assets/images/russian-flag.svg';
import britainFlag from '../assets/images/britain-flag.svg';

const data = [
  { label: "O'zbek", image: uzbekFlag, code: 'uz' },
  { label: 'Русский', image: russianFlag, code: 'ru' },
  { label: 'English', image: britainFlag, code: 'en' },
];

export default function LanguageSelect() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const [opened, setOpened] = useState(false);
  const selected = data.find((d) => d.code === locale) || data[0];

  const handleSelect = (item: (typeof data)[number]) => {
    router.replace(`/${item.code}${pathname}`);
    setOpened(false);
  };

  return (
    <Menu
      opened={opened}
      onOpen={() => setOpened(true)}
      onClose={() => setOpened(false)}
      radius="md"
      width="target"
      withinPortal
    >
      <Menu.Target>
        <UnstyledButton className={classes.control} data-expanded={opened || undefined}>
          <Group gap="xs">
            <Image alt="name" src={selected.image.src} w={22} h={22} />
            <span className={classes.label}>{selected.label}</span>
          </Group>
          <IconChevronDown size={16} className={classes.icon} stroke={1.5} />
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown>
        {data.map((item) => (
          <Menu.Item
            key={item.code}
            leftSection={<Image alt="name" src={item.image.src} w={18} h={18} />}
            onClick={() => handleSelect(item)}
          >
            {item.label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}
