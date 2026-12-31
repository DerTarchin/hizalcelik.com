import { FullImage } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        These are some CSS styles intended to transform a website into a dark theme, often times also
        improving the UI to look more modern and stylish. The code I write is then distributed on the <a target="_blank" href="https://userstyles.org/">
          userstyles.org
        </a> platform <span className="muted">(somewhat defunct as of 2020)</span> and applied to a website using
        an extension called <a
          target="_blank"
          href="https://chrome.google.com/webstore/detail/stylus/clngdbkpkpeebahjckkjfobafhncgmne?hl=en"
        >
          Stylus
        </a>
        . Some of these styles were initiall started as a project for <a target="_blank" href="https://web.archive.org/web/20180818224108/http://www.tradethetrend.guru/">
          TradeTheTrend
        </a>
        .
      </p>
      <p className="not-spaced">
        Unfortunately as websites are prone to changing every few years, some of these styles no longer work.
        And to make things worse, <a target="_blank" href="https://userstyles.org/">
          userstyles.org
        </a> seems to be defunkt and no longer maintained as of 2020, which makes it more difficult to successfully
        upload updates to my styles.
      </p>
      <h2 className="spaced">TradingView</h2>
      <p className="sub" style={{ marginTop: '5px' }}>
        <b>4,445</b> downloads <span className="muted">as of October 2020</span>
      </p>
      <FullImage images={['tv_white.jpg', 'tradingview1.jpg']} double />
      <p className="sub ta-right">
        <a target="_blank" href="https://userstyles.org/styles/145294/tradingview-flat-dark-theme">
          TradingView
        </a> is a stock data platform providing live quotes, interactive charts, and a social network for investors
        and traders.
      </p>
      <h2 className="spaced">Stocktwits</h2>
      <p className="sub" style={{ marginTop: '5px' }}>
        <b>264</b> downloads <span className="muted">as of October 2020</span>
      </p>
      <FullImage images={['st_white.jpg', 'stocktwits.jpg']} double />
      <p className="sub ta-right">
        <a target="_blank" href="https://userstyles.org/styles/140939/stocktwits-dark-theme-outdated">
          Stocktwits
        </a> is a social media platform for stock discussions, prices and market sentiment with millions of
        investors and traders.
      </p>
    </>
  );
}
