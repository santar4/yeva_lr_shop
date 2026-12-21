from django.test import TestCase
from django.urls import reverse

from catalog.templatetags.cloudinary_extras import (
    cld,
    cld_bg,
    cld_fill,
    cld_hero_mp4,
    cld_mp4,
    cld_portrait,
    cld_poster,
    cld_srcset,
    cld_webm,
)


class CatalogViewsTests(TestCase):
    def test_main_pages_return_200(self):
        for route_name in [
            'home',
            'catalog',
            'care_finder',
            'about',
            'partnership',
            'checkout',
            'account',
            'design_system',
            'robots_txt',
        ]:
            response = self.client.get(reverse(route_name))
            self.assertEqual(response.status_code, 200, f'Failed route: {route_name}')

    def test_product_detail_returns_200(self):
        response = self.client.get(
            reverse('product_detail', kwargs={'slug': 'lr-aloe-via-special-care'})
        )
        self.assertEqual(response.status_code, 200)


class CloudinaryFiltersTests(TestCase):
    SAMPLE_IMG = 'http://res.cloudinary.com/demo/image/upload/v1/eva_lr_shop/sample.webp'
    SAMPLE_VID = 'https://res.cloudinary.com/demo/video/upload/v1/eva_lr_shop/clip.mp4'

    def test_image_filters_and_https(self):
        self.assertEqual(
            cld(self.SAMPLE_IMG, 800),
            'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto:good,c_limit,w_800/v1/eva_lr_shop/sample.webp',
        )
        self.assertEqual(
            cld_bg(self.SAMPLE_IMG, 1600),
            'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto:eco,c_limit,w_1600/v1/eva_lr_shop/sample.webp',
        )
        self.assertEqual(
            cld_portrait(self.SAMPLE_IMG, 600),
            'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto:good,c_fill,g_face,w_600/v1/eva_lr_shop/sample.webp',
        )
        self.assertEqual(
            cld_fill(self.SAMPLE_IMG, '600x750'),
            'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto:good,c_fill,g_auto,w_600,h_750/v1/eva_lr_shop/sample.webp',
        )

    def test_no_double_transform(self):
        once = cld(self.SAMPLE_IMG, 800)
        self.assertEqual(cld(once, 800), once)

    def test_srcset_and_video_filters(self):
        srcset = cld_srcset(self.SAMPLE_IMG, '400,800')
        self.assertIn('w_400/v1/eva_lr_shop/sample.webp 400w', srcset)
        self.assertIn('w_800/v1/eva_lr_shop/sample.webp 800w', srcset)
        self.assertTrue(cld_webm(self.SAMPLE_VID, 1000).endswith('.webm'))
        self.assertTrue(cld_mp4(self.SAMPLE_VID, 1000).endswith('.mp4'))
        self.assertIn('so_0,f_auto,', cld_poster(self.SAMPLE_VID, 1000))
        self.assertIn('du_8,fps_24,vc_h264,ac_none', cld_hero_mp4(self.SAMPLE_VID, 1280))
