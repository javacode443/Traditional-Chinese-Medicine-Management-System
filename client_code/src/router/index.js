import { createRouter, createWebHashHistory } from 'vue-router'
import index from '../views'
import home from '../views/pages/home.vue'
import login from '../views/pages/login.vue'
import forumList from '@/views/pages/forum/list'
import yonghuList from '@/views/pages/yonghu/list'
import yonghuDetail from '@/views/pages/yonghu/formModel'
import yonghuAdd from '@/views/pages/yonghu/formAdd'
import yonghuRegister from '@/views/pages/yonghu/register'
import yonghuCenter from '@/views/pages/yonghu/center'
import yaocaileixingList from '@/views/pages/yaocaileixing/list'
import yaocaileixingDetail from '@/views/pages/yaocaileixing/formModel'
import yaocaileixingAdd from '@/views/pages/yaocaileixing/formAdd'
import yaocaixinxiList from '@/views/pages/yaocaixinxi/list'
import yaocaixinxiDetail from '@/views/pages/yaocaixinxi/formModel'
import yaocaixinxiAdd from '@/views/pages/yaocaixinxi/formAdd'
import cartList from '@/views/pages/shop_order/cart'
import addressList from '@/views/pages/shop_address/list'
import kucunxinxiList from '@/views/pages/kucunxinxi/list'
import kucunxinxiDetail from '@/views/pages/kucunxinxi/formModel'
import kucunxinxiAdd from '@/views/pages/kucunxinxi/formAdd'
import chukuxinxiList from '@/views/pages/chukuxinxi/list'
import chukuxinxiDetail from '@/views/pages/chukuxinxi/formModel'
import chukuxinxiAdd from '@/views/pages/chukuxinxi/formAdd'
import newsList from '@/views/pages/news/list'
import order_confirm from '@/views/pages/shop_order/confirm'
import ordersList from '@/views/pages/shop_order/list'

const routes = [{
		path: '/',
		redirect: '/index/home'
	},
	{
		path: '/index',
		component: index,
		children: [{
			path: 'home',
			component: home
		}
		, {
			path: 'forumList',
			component: forumList
		}
		, {
			path: 'yonghuList',
			component: yonghuList
		}, {
			path: 'yonghuDetail',
			component: yonghuDetail
		}, {
			path: 'yonghuAdd',
			component: yonghuAdd
		}
		, {
			path: 'yonghuCenter',
			component: yonghuCenter
		}
		, {
			path: 'yaocaileixingList',
			component: yaocaileixingList
		}, {
			path: 'yaocaileixingDetail',
			component: yaocaileixingDetail
		}, {
			path: 'yaocaileixingAdd',
			component: yaocaileixingAdd
		}
		, {
			path: 'yaocaixinxiList',
			component: yaocaixinxiList
		}, {
			path: 'yaocaixinxiDetail',
			component: yaocaixinxiDetail
		}, {
			path: 'yaocaixinxiAdd',
			component: yaocaixinxiAdd
		}
		, {
			path: 'cartList',
			component: cartList
		}
		, {
			path: 'addressList',
			component: addressList
		}
		, {
			path: 'kucunxinxiList',
			component: kucunxinxiList
		}, {
			path: 'kucunxinxiDetail',
			component: kucunxinxiDetail
		}, {
			path: 'kucunxinxiAdd',
			component: kucunxinxiAdd
		}
		, {
			path: 'chukuxinxiList',
			component: chukuxinxiList
		}, {
			path: 'chukuxinxiDetail',
			component: chukuxinxiDetail
		}, {
			path: 'chukuxinxiAdd',
			component: chukuxinxiAdd
		}
		, {
			path: 'newsList',
			component: newsList
		}
		, {
			path: 'order_confirm',
			component: order_confirm
		}
		, {
			path: 'ordersList',
			component: ordersList
		}
		]
	},
	{
		path: '/login',
		component: login
	}
	,{
		path: '/yonghuRegister',
		component: yonghuRegister
	}
]

const router = createRouter({
  history: createWebHashHistory(process.env.BASE_URL),
  routes
})

export default router
