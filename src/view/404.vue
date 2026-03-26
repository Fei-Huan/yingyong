<template>
<el-col :sm="12" :lg="6" :xl="4">
      <el-result
        icon="warning"
        title="404提示"
        sub-title="你找的页面走丢了"
      >
        <template #extra>
          <el-button type="primary" @click="$router.push('/')">Back</el-button>
        </template>
      </el-result>
    </el-col>
</template>