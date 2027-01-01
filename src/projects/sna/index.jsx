import { FullImage, ImageCard, ImageGroup, SourceLink, Tab, TabLink, Tabs, Video } from '@/components';

export default function Content() {
  return (
    <>
      <Video name="documentation" ratio="1920/1080" title="Social Network Analyzer Documentation" autoplay silent />
      <p>
        This is a framework capable of running multiple social network related data-retrieval and analysis
        plugins, and giving the analysis plugins a window to display their results. My team and I developed a
        robust platform capable of handling multiple data retreival and analysis calls efficiently, while
        providing a simple to use but powerful API. We even built a GUI library for third party developers to
        use to make their jobs easier for front end programming.
      </p>
      <p className="sub muted">
        Read the project intro paper <a target="_blank" href="/assets/media/indie/sna/intro.pdf">
          here
        </a>
        . <br />
        Team members were <a target="_blank" href="https://github.com/jbrown215">
          Jordan Brown
        </a> and <a target="_blank" href="https://www.facebook.com/marceloyuela">
          Marcel Oyuela-Bonzani
        </a>
        .
      </p>
      <FullImage image="figure1.jpg" spaced />
      <ImageCard image="models.jpg" right>
        <h3>Architecture and Design Choices</h3>
        <p>
          The interface is designed to be sleek, minimal and modular, allowing for any number of data or
          analysis plugins to be simultaneously displayed in a clean fashion. The included visualizer library
          has a complete set of data control and chart tools that have matching styles to provide a unified
          look from multiple developers.
        </p>
        <p>
          The API for data plugins and analysis plugins is simple to use but powerful, allowing for seamless
          communication between plugins and data storage. This allows anyone to create their own plugin for
          analysis or data collection, use our visualizer library and integrate it quickly and easily with our
          system, simply by importing it in the interface.
        </p>
      </ImageCard>
      <div className="spaced">
        <h3>Documentation / API</h3>
        <p className="sub muted" style={{ marginBottom: '20px' }}>
          Also available on <a
            target="_blank"
            href="https://github.com/DerTarchin/Social-Network-Analyzer/blob/master/wiki/Documentation.md"
          >
            GitHub
          </a>
        </p>
        <Tabs>
          <Tab id="posts" title="Posts" active>
            <p>
              Posts are the core of social networks, and they are also the core of our Framework. We define
              posts to have the following fields:
            </p>
            <pre>
              <code>{`User (String)
Time (Date)
Location (String)
Text (String)
Source (String)
Responses (int)
Sentiment (SentimentEnum)`}</code>
            </pre>
            <p>
              While plugin writers are responsible for determining the first six fields, the Framework takes
              responsibility for determining the Sentiment of the post.
            </p>
            <h4>User</h4>
            <p>
              User is a String representing a way to identify a user of a social network. The plugin writers
              can determine whether they want to use the username or actual name (or something else) for this
              field.
            </p>
            <h4>Time</h4>
            <p>
              We use the builtin Date class in Java to represent the time. It is up to the plugin writer to
              parse the time from their social networks.
            </p>
            <h4>Location</h4>
            <p>
              We represent location as a String, which should be some concise way of identifying the location
              of a post (e.g. city or state).
            </p>
            <h4>Source</h4>
            <p>
              By source, we mean the name of the social network you are pulling data from. For example,
              Facebook, Twitter, Tindr, etc.
            </p>
            <h4>Responses</h4>
            <p>
              The plugin writers can define responses however they choose. One particular definition could be
              favorites + retweets on Twitter.
            </p>
            <h4>Sentiment</h4>
            <p>
              We categorize sentiment as either positive, negative, or neutral, which is represented in the
              SentimentEnum as POSITIVE, NEGATIVE, and NEUTRAL respectively.
            </p>
          </Tab>
          <Tab id="data" title="Data">
            <p>
              Data is the main object the <TabLink to="analysisplugins">Analysis Plugins</TabLink> will
              interact with from the Framework. This class provides flexible ways of allowing the plugins to
              access the posts they wanted. It provides methods to either get all the posts that passed each
              filter, or to get the posts that passed a specific filter. Note that if a Post passes any one
              filter it'll be in the Data object's set of posts. If the Analysis Plugins provide no filters,
              they'll still be able to access all the posts via the Data object using the <code>getPosts()</code> method.
            </p>
          </Tab>
          <Tab id="dataplugins" title="Data Plugins">
            <p>
              Data plugins supply all of the Posts to the framework. The plugin writers will have a wealth of
              tools available to them in order to ease the process (See <TabLink to="weblib">Web Library</TabLink>) of both fetching and parsing the data. All of the <TabLink to="posts">Posts</TabLink> that can be fetched are added into the pool of posts that
              the Framework keeps track of in order to pass them to the analysis plugins in the <a href="#data" data-toggle="tab">
                Data
              </a> object.
            </p>
            <h4>Query Data</h4>
            <p>
              Our framework allows for data plugins to specify a mapping, from string to string, of a key to a
              value that allows for runtime selected parameters to be involved with data retrieval. Once
              created, our framework automatically creates fields for these parameters in the GUI. The user
              can then type in a value for the key, hit APPLY, and the dataplugin will receive the updated
              mapping allowing them to get data related to the parameter. For example, let's say we have a
              plugin that pulls tweets. If we want tweets from a specific person, we can create a <code>"User": "Username"</code> mapping for our query, return that, and the framework will
              automatically create a text field titled "Username". Once someone types into that text box and
              hits apply, (let's say they typed <code>"Bob McGee"</code>), the data plugin then gets the
              mapping back, but now it's <code>"User": "Bob McGee"</code>, which can then be used to load data
              related to Bob McGee. Side note: if <code>"password"</code> is the parameter key, the textfield
              will automatically be an encoded password field.
            </p>
          </Tab>
          <Tab id="analysisplugins" title="Analysis Plugins">
            <p>
              Analysis Plugins allow users to analyze data received from the Data Plugins. Our Framework has a
              concept of data sources for Analysis Plugins, which means that we have the users select the data
              plugins to analyze in the analysis plugins. Only posts that come from those Data Plugins will be
              passed to the Analysis Plugin. An Analysis Plugin can have multiple data sources. To set a data
              source for an analysis plugin, use <code>framework.addDataSourceForAnalysisPlugin</code>.
            </p>
            <h4>Filters</h4>
            <p>
              Filters are our way of making the filtering of posts as extensible and reusable as possible for
              the plugin writers. A Filter has just one method, <code>passesFilter</code>, which takes in a
              post and should return true if and only if that post passes the filter. Since Filters will be
              their own classes, one filter can be used across multiple Analysis Plugins.
            </p>
          </Tab>
          <Tab id="weblib" title="Web Library">
            <p>
              The goal of this library is to make is as easy as possible to parse one of the most common ways
              of encoding data, as well as to make it as easy as possible to send a variety of requests to
              different endpoints. We acheived this goal by doing error checking for you, which will help make
              writing code for the plugins look much cleaner and shorter.
            </p>
            <h4>SimpleJson Parsing</h4>
            <p>
              These classes are wrappers around the <a href="https://github.com/stleary/JSON-java" target="_blank">
                Json parsing library
              </a>
              . We call it <code>'Simple'</code> because all the JSON parsing methods in the library throw an
              exception. The <code>SimpleJson</code> classes will automatically catch these errors for you and
              print a message to the console letting you know the error occured.
            </p>
            <h4>SimpleJsonArray</h4>
            <p>
              The <code>SimpleJsonArray</code> makes parsing JSON arrays extremely easy. If you input a String
              into the constructor, it'll allow you to easily access the entries as <code>SimpleJsonObjects</code>. Simply use the <code>getJsonObject(index)</code> method to get a <code>SimpleJsonObject</code>. If an object is another array, you could use <code>getJsonArray(index)</code>. The final feature this class provides is the <code>asStringArray</code> method, which will allow you to iterate over the items in the array
              as Strings.
            </p>
            <h4>SimpleJsonObject</h4>
            <p>
              This class makes parsing JSON objects trivial. Simply use the <code>getString("field")</code> method to get the field in the JsonObject as a string. This is probably the most common method
              you'll be using, but we have also provided ways to get ints, doubles, and even a <code>SimpleJsonArray</code> from a field.
            </p>
            <h4>HTTPUtils</h4>
            <p>
              The <code>HTTPUtils</code> class provide easy interfaces to send <code>GET</code> and <code>POST</code> requests. The <code>sendGetRequest</code> method is very straightforward:
              provide a url, and it will provide a response.
            </p>
            <p>
              The <code>sendPostRequest</code> allows you to pass in a map from string to string, which will
              add those keys and values to the request data.
            </p>
          </Tab>
          <Tab id="vislib" title="Visualizer Library">
            <p>
              To see a demo use of this library, look at the included <code>VisualizerDemo</code> analysis
              plugin.
            </p>
            <p>
              This custom library can be used to create stunning visuals with modular GUI controls to modify
              and manage the data, posts, charts, analysis or any other parameter of an analysis plugin,
              without having to do any GUI coding yourself. The library is very simple to use (only takes 1-4
              lines of code for each component) and provides many options for controls, charts, and
              organization. The library uses <a target="_blank" href="http://www.chartjs.org/">
                Chart.js
              </a>
              .
            </p>
            <p>
              To use the visualizer library instead of creating your own GUI, simply create a new instance:
            </p>
            <pre>
              <code>{'Visualizer vis = new Visualizer();'}</code>
            </pre>
            <p>Then add it to the provided JPanel:</p>
            <pre>
              <code>{'panel.add(vis);'}</code>
            </pre>
            <p>
              Optionally, you can set the title or add any control panels and charts to the visualizer
              instance like this:
            </p>
            <pre>
              <code>{`vis.setTitle("My Analysis Plugin");
vis.addControlPanel(new ControlPanel());
vis.addChart(new RadarChart()); // visualizer can only display a maximum of 4 charts.
// you can specify the index to display the control panel or chart by calling
// vis.addControlPanel(index, ControlPanel) or
// vis.addChart(index, Chart)
// where index is an int and ControlPanel or Chart are control panel or chart instances.`}</code>
            </pre>
            <p>
              If you are creating the library for the first time, you must call <code>vis.display()</code> AFTER adding all of the components (listed below) you want. If you need to update the GUI with
              changed/removed/added components (such as whenever <code>doAnalysis()</code> is called) you
              should use <code>vis.refresh()</code> to update the screen.
            </p>
            <h4>Control Panels</h4>
            <p>
              You can add any number of control panels, which are groups of Controls, to the Visualizer,
              displayed in the order added unless an index is specified.
            </p>
            <p>An example control panel:</p>
            <pre>
              <code>{`// creates a control pane with 42 toggle controls
ControlPanel cp = new ControlPanel();
cp.setLabel("Toggle Settings");
for(int i=0; i<42; i++) {
    cp.addControl(new ToggleControl());
}
// or cp.addControl(0, new ToggleControl()) to add to the first index`}</code>
            </pre>
            <p>
              To add each Control Panel to the Visualizer, add by calling <code>vis.addControlPanel(cp)</code>
              .
            </p>
            <p>Example of two control panels:</p>
            <ImageGroup images={['figure2.jpg']} className="img-single paragraph vert" />
            <h4>Controls</h4>
            <p>
              You can add any number of controls to any control panel, displayed in the order added unless an
              index is specified. Each control has very simple setter/getter methods to make implementing it
              in your plugin as easy as possible.
            </p>
            <p>
              To create a control, simply initialize it <code>SliderControl control = new SliderControl()</code> and optionally add a label <code>control.setLabel("Number of Posts to Get")</code> or set a default value to display on
              startup <code>{'control.setDefaultValue( value)'}</code> where <code>{''}</code> is the accepted
              value type (defined in list below). To get a value, call <code>control.getValue()</code>.
            </p>
            <p>
              You can store multiple controls using the Control interface. Here is an example method of
              storage below:
            </p>
            <pre>
              <code>{`// list to store controls in
private ArrayList controls = new ArrayList();
// add empty controls to list
for(int i=0; i<42; i++) {
    controls.add(new RangeControl())
}
// print values from all controls
for(Control c : controls) {
    System.out.println(c.getValue());
}
`}</code>
            </pre>
            <h4>Control types available:</h4>
            <p>To see an example of them, see the image in the Control Panel section</p>
            <pre>
              <code>{`TextFieldControl (String) // can be set to a password field
RangeControl (Range) // Tuple with String min and String max
SliderControl (int) // constructor requires (min,max)
ToggleControl (boolean)`}</code>
            </pre>
            <h4>Charts</h4>
            <p>
              You can add up to 4 charts to the visualizer, displayed in the order added unless an index is
              specified. Each chart contains a list of data, and can be divided by datasets (groups of data)
              depending on if it is a multi-dataset chart or not.
            </p>
            <p>
              An example use of a single dataset chart is to display the most used words in a collection of
              posts.
            </p>
            <p>
              An example use of a multi-dataset chart is to display the number of times a group of users
              posted per month for a year, with each user being a dataset containing it's own monthly values.
              Multi-dataset charts also have a detail level, which displays the labeling and grid lines if set
              to "true". You can set this by using <code>chart.setDetailed(true)</code> and by default, <code>chart.isDetailed()</code> is false.
            </p>
            <p>Charts use DataPoints for their individual data values. This is the constructor:</p>
            <pre>
              <code>{`public DataPoint(String label, String group, double value);
// label : name of the section of the chart the data belongs to
// group : name of the dataset the point belongs to
// value : value of the point
// you can optionally use the setter/getter methods for each individual parameter`}</code>
            </pre>
            <ImageGroup images={['figure4.jpg']} className="img-single paragraph" />
            <p>
              As an example, the figure above shows how the numbers on the side are the value, the
              descriptions along the bottom are the labels, and the colors are the groups.
            </p>
            <p>
              You can add data to charts by calling <code>chart.addData(new DataPoint("item1",null,42)</code> and can also precede the datapoint with an index to add to a specific index.
            </p>
            <p>
              To see a full list of available methods, take a look at the Chart interface (
              <code>Chart.java</code>).
            </p>
            <ImageGroup images={['figure3.jpg']} className="img-single paragraph" />
            <h5>Chart types available:</h5>
            <pre>
              <code>{`DonutChart (single dataset)
PieChart (single dataset)
PolarChart (single dataset)
LineChart (multiple datasets)
BarChart (multiple datasets)
RadarChart (multiple datasets)`}</code>
            </pre>
          </Tab>
        </Tabs>
      </div>
      <SourceLink href="https://github.com/DerTarchin/Social-Network-Analyzer" title="View the source code" />
    </>
  );
}
