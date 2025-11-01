	import {
		createRouter,
		createWebHashHistory
	} from 'vue-router'
	import forum from '@/views/forum/list'
	import news from '@/views/news/list'
	import address from '@/views/address/list'
	import yonghu from '@/views/yonghu/list'
	import yaocaileixing from '@/views/yaocaileixing/list'
	import yaocaixinxi from '@/views/yaocaixinxi/list'
	import orders from '@/views/orders/list'
	import kucunxinxi from '@/views/kucunxinxi/list'
	import config from '@/views/config/list'
	import users from '@/views/users/list'
	import cart from '@/views/cart/list'
	import chukuxinxi from '@/views/chukuxinxi/list'

export const routes = [{
		path: '/login',
		name: 'login',
		component: () => import('../views/login.vue')
	},{
		path: '/',
		name: '首页',
		component: () => import('../views/index'),
		children: [{
			path: '/',
			name: '首页',
			component: () => import('../views/HomeView.vue'),
			meta: {
				affix: true
			}
		}, {
			path: '/updatepassword',
			name: '修改密码',
			component: () => import('../views/updatepassword.vue')
		}
		
		,{
			path: '/forum',
			name: '我的发布',
			component: forum
		}
		,{
			path: '/news',
			name: '公告资讯',
			component: news
		}
		,{
			path: '/address',
			name: '地址',
			component: address
		}
		,{
			path: '/yonghu',
			name: '用户',
			component: yonghu
		}
		,{
			path: '/yaocaileixing',
			name: '药材类型',
			component: yaocaileixing
		}
		,{
			path: '/yaocaixinxi',
			name: '药材信息',
			component: yaocaixinxi
		}
		,{
			path: '/orders',
			name: '订单管理',
			component: orders
		}
		,{
			path: '/kucunxinxi',
			name: '库存信息',
			component: kucunxinxi
		}
		,{
			path: '/config',
			name: '轮播图',
			component: config
		}
		,{
			path: '/users',
			name: '管理员',
			component: users
		}
		,{
			path: '/cart',
			name: '购物车',
			component: cart
		}
		,{
			path: '/chukuxinxi',
			name: '出库信息',
			component: chukuxinxi
		}
		]
	},
]

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router
