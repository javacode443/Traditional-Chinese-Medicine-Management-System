const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
			menuList:[
				{
					name: '药材信息',
					icon: 'icon-common22',
					child:[
						{
							name:'药材信息',
							url:'/index/yaocaixinxiList'
						},
					]
				},
				{
					name: '论坛交流',
					icon: 'icon-common42',
					child:[
						{
							name:'论坛交流',
							url:'/index/forumList'
						},
					]
				},
				{
					name: '新闻资讯',
					icon: 'icon-common43',
					child:[
						{
							name:'公告资讯',
							url:'/index/newsList'
						},
					]
				},
			]
        }
    },
    getProjectName(){
        return {
            projectName: "基于Spring Boot的中药材管理系统"
        } 
    }
}
export default config
