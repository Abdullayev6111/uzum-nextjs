'use client';

import { FaInstagram, FaTelegram, FaFacebook, FaYoutube } from 'react-icons/fa';
import { useTranslations } from 'next-intl';
import Link from 'next/link';

function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="container">
      <div className="footer-top">
        <div className="footer-card">
          <h1>{t('aboutUs')}</h1>
          <Link href="/">{t('deliveryPoint')}</Link>
          <Link href="/">{t('vacancies')}</Link>
        </div>

        <div className="footer-card">
          <h1>{t('forUsers')}</h1>
          <Link href="/">{t('contact')}</Link>
          <Link href="/">{t('faq')}</Link>
        </div>

        <div className="footer-card">
          <h1>{t('entrepreneur')}</h1>
          <Link href="/">{t('sellInUzum')}</Link>
          <Link href="/">{t('loginSellersAcount')}</Link>
          <Link href="/">{t('assignmentBox')}</Link>
        </div>

        <div className="footer-main-card">
          <h3>{t('download')}</h3>
          <h4>{t('socialMedia')}</h4>

          <div className="messengers">
            <Link target="_blank" href="https://www.instagram.com/uzum.market/">
              <FaInstagram />
            </Link>
            <Link target="_blank" href="https://t.me/uzum_market">
              <FaTelegram />
            </Link>
            <Link target="_blank" href="https://www.facebook.com/uzummarket">
              <FaFacebook />
            </Link>
            <Link target="_blank" href="https://www.youtube.com/channel/UCY3nNF2MUDKHrELA6LzbnHA">
              <FaYoutube />
            </Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-agreements">
          <Link href="/privacy-policy">{t('security')}</Link>
          <Link href="/user-agreement">{t('userSecurity')}</Link>
        </div>
        <p>{t('rightsReserved')}</p>
      </div>
    </footer>
  );
}

export default Footer;
