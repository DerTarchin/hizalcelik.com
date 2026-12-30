import { Fragment } from 'react';
import { Page } from '@/components/Page';
import { Tab, Tabs } from '@/components/Tabs';
import styles from '@/styles/about.css?inline';
import courses from '../../data/courses.json';

export default function About() {
  return (
    <Page name="about">
      {/* Restyles shared elements, so it only applies while this page is open. */}
      <style>{styles}</style>

      <div className="parallel v-mid">
        <div className="width33">
          <div className="img-single">
            <img
              className="b-lazy"
              data-src="/assets/media/indie/about/propic_slim.jpg"
              src="/assets/media/black.jpg"
            />
          </div>
        </div>
        <div className="width66">
          <h1 id="helloworld">Hello World</h1>
        </div>
      </div>

      <LinkBar
        links={{
          'view my resume': '/assets/media/indie/about/resume.pdf',
          'email me': 'mailto:hizalcelik@gmail.com',
          'connect with me': 'https://www.linkedin.com/in/hizal/',
          'follow me': 'https://www.instagram.com/hizalcelik/',
        }}
      />

      <p>
        I’m diligent in my pursuit for visual perfection. The fusion of my abilities developed across diverse
        interests helps me to generate creative solutions to challenges in tasks.
      </p>
      <p>
        I love creating <a href="/search?k=front%20end/">interfaces and designs</a> as well as <a href="/search?k=back%20end/">back end development</a> for <a href="/search?k=webapp/">apps</a> and <a href="/search?k=game%20design/">games</a>. The quality of my work has often been highlighted by my
        supervisors as above my colleagues’. I always try to make the most unique and functional product in any
        professional or personal project. I’m an adaptive learner and can adjust quickly to new environments
        and tools.
      </p>

      <div>
        <p style={{ margin: '0 0 20px 0' }}>
           Studied <a href="https://www.isri.cmu.edu/index.html" target="_blank">
            Software Engineering
          </a> and <a href="https://art.cmu.edu/" target="_blank">
            Electronic and Time-Based Media
          </a> at Carnegie Mellon University, Class of 2018. </p>
        <Tabs>
          {Object.entries(courses).map(([year, terms], i, { length }) => (
            <Tab key={year} id={`y${i + 1}`} title={year} active={i === length - 1}>
              <div className="parallel courses">
                {terms.map((term) => (
                  <Term key={term.term} {...term} />
                ))}
              </div>
            </Tab>
          ))}
        </Tabs>
      </div>

      <LinkBar
        links={{
          github: 'https://github.com/DerTarchin',
          youtube: 'https://www.youtube.com/user/DerTarchinPro',
          vimeo: 'https://vimeo.com/user8121834',
          deviantart: 'https://dertarchin.deviantart.com/gallery/',
          flickr: 'https://www.flickr.com/photos/dertarchin/',
        }}
      />
    </Page>
  );
}

/** One semester from data/courses.json. ("archived" there is a backup copy, in case a link dies.) */
function Term({ term, courses }) {
  return (
    <div className="width50">
      <h4>{term}</h4>
      {courses.map(({ name, type, field, catalog, href, award }) => (
        <Fragment key={catalog ?? name}>
          {award && <br />}
          <a target="_blank" href={href} title={catalog}>
            {award ? <em>{name}</em> : name}
            {type && <sub>{type}</sub>}
            {field && <span>{field}</span>}
          </a>
        </Fragment>
      ))}
    </div>
  );
}

function LinkBar({ links }) {
  return (
    <div className="footer-tags">
      {Object.entries(links).map(([label, href]) => (
        <Fragment key={label}>
          <a href={href}>{label}</a> </Fragment>
      ))}
    </div>
  );
}
