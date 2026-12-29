import { FullImage, ImageCard } from '@/components';

export default function Content() {
  return (
    <>
      <FullImage image="downrev.jpg" />
      <p>
        <em>Nickel</em> is a service that automatically finds trading opportunities in the stock market based
        on trends, charts and technical analysis. My algorithm scans thousands of stocks in the market and
        analyzes their charts based on a modular set of patterns, trends or other indicators and displays the
        results for users to use in their daily trading decisions.
      </p>
      <ImageCard image="detail.jpg" right>
        <p>
          I put a great emphasis on design and user experience, something that is sadly rare in the financial
          industry. I am also constantly optimizing my algorithms and front end code to be more efficient and
          speedy.
        </p>
        <p>
          The provided results by <em>Nickel</em> are displayed in a modern, clean design with a minimal
          interface, giving users a clear view of the pattern while not overloading with unnecessary
          information.
        </p>
      </ImageCard>
      <p>
        Unlike traditional stock screeners that only use mathematical indicators and single-bar patterns, <em>Nickel</em> can also find multi-bar chart patterns and any other visual indicator. The list of
        patterns and indicators used by my algorithms is also expandable and modular.
      </p>
      <ImageCard image="filter.jpg">
        <p>
          Users are able to browse different patterns indicated by minimalist icons in the menu bar. The app
          also provides the ablity to filter, sort and save stocks based on a number of parameters, as well as
          the ability to export their lists to the popular stock charting app <a target="_blank" href="https://www.tradingview.com/">
            TradingView
          </a>
          , which I've also made a matching <a href={'/?c=design&w=darktheme'}>CSS dark theme</a> for.
        </p>
      </ImageCard>
      <p>
        Development on <em>Nickel</em> has been suspended and is no longer a live service. Due to API
        limitations at the time, <em>Nickel</em> was only able to scan markets once a day, after markets
        close. While this is very useful for trading the next day, the idea was to add real-time scanning
        ability with custom notifications and alerts for users to take advantage of. I planned to use <a target="_blank" href="https://intrinio.com/">
          Intrinio
        </a> for real-time market data.
      </p>
    </>
  );
}
