import { GalleryCard, ImageCard, ImageGrid, ImageLink, SourceLink } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        The <a target="_blank" href="https://en.wikipedia.org/wiki/Brenizer_Method">
          Brenizer method
        </a> is a technique that creates unique photos that exhibit a wide angle with a shallow depth of field
        (focus), using Panorama-stitching techniques to compile the images into one collage. The whole series
        really felt special to me because I often focus on composition and positioning in my portraiture and
        photography in general, but in this project I never knew what an image looked like until after it is
        stitched together back home.
      </p>
      <p className="sub">
        The following were each created with a range of 20-60 photos, stitched together, cropped and edited.
      </p>
      <SourceLink
        href="/assets/media/indie/brenizer/artist_statement.pdf"
        title="View My Artist Statement"
        icon="doc"
        right
        tall
      />
      <ImageGrid
        images={[
          'shot1.jpg',
          'shot3.jpeg',
          'shot4.jpeg',
          'shot5.jpeg',
          'shot6.jpeg',
          'shot7.jpeg',
          'shot8.jpeg',
          'shot9.jpeg',
          'shot10.jpeg',
          'shot11.jpg',
          'shot12.jpg',
        ]}
        spaced
      />
      <h3 className="spaced">Raw Collages</h3>
      <p className="sub">
        I sometimes cannot decide between what is the "final form" that this series should have- the cropped,
        edited photos above or the true Brenizer collages below. Some ahve been edited for my end-of-semester
        gallery, and others are raw.
      </p>
      <ImageGrid
        images={[
          'shot1_raw.jpg',
          'shot3_raw.jpg',
          'shot4_raw.jpg',
          'shot5_raw.jpg',
          'shot6_raw.jpg',
          'shot7_raw.jpg',
          'shot8_raw.jpg',
          'shot9_raw.jpg',
          'shot10_raw.jpg',
          'shot11_raw.jpg',
          'shot12_raw.jpeg',
          'shot13_raw.jpg',
          'shot14_raw.jpg',
          'shot15_raw.jpg',
          'shot18_raw.jpg',
          'shot19_raw.jpg',
          'shot20_raw.jpg',
          'shot21_raw.jpg',
          'shot22_raw.jpg',
          'test_raw.jpg',
        ]}
      />
      <GalleryCard
        images={[
          'process1_1.jpg',
          'process1_2.jpg',
          'process1_3.jpg',
          'process1_4.jpg',
          'process1_5.jpg',
          'process1_6.jpg',
          'process1_7.jpg',
          'process1_8.jpg',
          'process1_9.jpg',
          'process1_10.jpg',
          'process1_11.jpg',
          'process1_12.jpg',
          'process1_13.jpg',
          'process1_14.jpg',
          'process1_15.jpg',
          'process1_16.jpg',
          'process1_17.jpg',
          'process1_18.jpg',
          'process1_19.jpg',
          'process1_20.jpg',
          'process1_21.jpg',
          'process1_22.jpg',
          'process1_23.jpg',
          'process1_24.jpg',
          'process1_25.jpg',
          'process1_26.jpg',
          'process1_27.jpg',
          'process1_28.jpg',
          'process1_29.jpg',
          'process1_30.jpg',
          'process1_31.jpg',
          'process1_32.jpg',
          'process1_33.jpg',
          'process1_34.jpg',
          'process1_35.jpg',
          'process1_36.jpg',
          'process1_37.jpg',
          'process1_38.jpg',
          'process1_39.jpg',
          'process1_40.jpg',
          'process1_41.jpg',
          'process1_42.jpg',
          'process1_43.jpg',
          'process1_44.jpg',
        ]}
        small
        spaced
      >
        <h3>Step 1</h3>
        <p>
          Using your choice of portrait or zoom lens, take photos in expanding spirals to cover as much of the
          scene as you can. In my case, for this photo I took 44 photos using a 50mm prime lens.
        </p>
        <p>
          Be sure to keep the camera settings and lens on manual, in order to keep the focal distance and
          lighting the same consistency throughout. If you are outdoors, however, clouds come and go and may
          mess with the colors between images.
        </p>
      </GalleryCard>
      <ImageCard image="process2.jpg" right>
        <h3>Step 2</h3>
        <p>
          Use Photoshop's "Photomerge" feature <ImageLink image="process2">to layer images</ImageLink> together.
        </p>
      </ImageCard>
      <ImageCard image="process3.jpg">
        <h3>Step 3</h3>
        <p>
          The "Photomerge" feature will automatically create masks to more seamlessly <ImageLink image="process3">blend the layers together</ImageLink>.
        </p>
      </ImageCard>
      <ImageCard image="process4.jpg" right>
        <h3>Step 4</h3>
        <p>
          Optionally, you can edit photos to a more traditional cropping and framing. In my case, I kept the
          panorama-like aspect ratio to create <ImageLink image="process4">this final composition.</ImageLink>
        </p>
      </ImageCard>
      <ImageCard image="process5.jpeg">
        <h3>Step 5</h3>
        <p>
          Edit the <ImageLink image="process5">final image</ImageLink> to fit your style.
        </p>
      </ImageCard>
    </>
  );
}
