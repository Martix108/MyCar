import { Carousel } from '@mantine/carousel'
import { Image } from '@mantine/core'
import classes from './AdPageCarousel.module.css'

interface Props {
    photos: string[]
}

export function AdCarousel({ photos }: Props) {
    if (!photos.length) return null

    return (
        <Carousel
            withIndicators
            withControls
            draggable
            slideGap="md"
            controlSize={60}
            controlsOffset="xs"
            classNames={classes}
            style={{height:'100%'}}
        >
            {photos.map((src, i) => (
                <Carousel.Slide key={i}>
                    <Image
                        src={src}
                        alt={`Zdjęcie ${i + 1}`}
                        radius="md"
                        style={{ height: '34vh', width: '100%', objectFit: 'cover' }}
                    />
                </Carousel.Slide>
            ))}
        </Carousel>
    )
}
